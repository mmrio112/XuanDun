# UTMStack / Server 自动安装 ISO

本文说明如何基于 Ubuntu Server 的 `autoinstall` 机制构建定制 ISO。
核心思路是：解包官方 ISO，补入 `user-data` 和 `meta-data`，再重新打包。

## 背景

从 Ubuntu 20.04 之后，服务器自动安装从传统的 pre-seed 迁移到了 `user-data` 方式。
`user-data` 的格式与 cloud-init 类似，同时还会传给安装工具 `curtin`。

## 先决条件

在 Ubuntu 22.04.4 上构建该 ISO 需要以下工具：

- `7z`：用于解包原始 ISO
- `wget`：用于下载最新的 Ubuntu Server ISO
- `xorriso`：用于重新生成 ISO

常见问题主要有两类：

- `user-data` 语法写错。
- YAML 缩进或字段配置错误。

## 步骤 1：准备构建目录并下载 ISO

```bash
mkdir -p ISO/source-files
cd ISO
wget https://cdimage.ubuntu.com/ubuntu-server/jammy/daily-live/current/jammy-live-server-amd64.iso -O jammy-live-server-amd64.iso
```

## 步骤 2：解包 ISO 和分区镜像

Ubuntu 22.04 的 ISO 结构和 20.04 不同，包含独立的 mbr、efi 和安装根镜像。
可以使用 `7z` 解包，它会把 `mbr` 和 `efi` 分区镜像一起提取出来：

```bash
7z -y x jammy-live-server-amd64.iso -osource-files
mv source-files/'[BOOT]' BOOT
cd source-files
```

解包后，你会看到一个名为 `[BOOT]` 的目录，里面保存了 `1-Boot-NoEmul.img` 和 `2-Boot-NoEmul.img`。
它们分别对应 mbr 和 UEFI 分区镜像，重新打包时会用到。

## 步骤 3：修改 grub 配置

把 `grub.cfg` 放到 `boot/grub/grub.cfg`，并为 `user-data` 和 `meta-data` 准备目录。

```bash
mkdir -p server
```

如果你需要多套安装方案，也可以为不同的 `user-data` 准备不同目录，再在 grub 菜单中增加入口。

## 步骤 4：创建自定义 `user-data`

这里需要按照 Ubuntu autoinstall 的文档编写 `user-data`。
`meta-data` 可以是空文件，但必须存在。

```bash
touch server/meta-data
touch server/user-data
```

## 步骤 5：重新生成 ISO

完成修改后，运行打包脚本：

```bash
./iso-build.sh
```

脚本会把第 2 步提取出来的分区镜像重新加入到新 ISO 中。

## 注意

- 重新打包前请再次检查 YAML 缩进和字段名。
- 如果你只是想修改安装参数，通常只需要改 `user-data`。
