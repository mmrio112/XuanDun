import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {FederationConnectionService} from '../../../app-management/connection-key/shared/services/federation-connection.service';

@Component({
  selector: 'app-guide-json',
  templateUrl: './guide-json.component.html',
  styleUrls: ['./guide-json.component.scss']
})
export class GuideJsonComponent implements OnInit, AfterViewInit {
  instance = window.location.hostname;
  mask = '**********************************';
  pythonCode = `
# 使用 Python requests 库发送日志
import requests
import json

# 定义 URL
url = "https://${this.instance}:8080/v1/logs"
logs = []  # 替换为你的实际日志数据
payload = json.dumps(logs)

# 定义请求头
headers = {
  'Utm-Connection-Key': '${this.mask}',
  'Utm-Log-Source': '${this.translateService.instant('appModule.guides.json.headers.logSourceValue')}',
  'Content-Type': 'application/json'
}

# 发起 POST 请求
response = requests.request("POST", url, headers=headers, data=payload)

# 输出响应
print(response.text)
`;

  javaCode = `
// 创建 OkHttpClient 实例
OkHttpClient client = new OkHttpClient().newBuilder().build();

// 定义媒体类型和请求体（将其替换为你的实际请求体）
MediaType mediaType = MediaType.parse("application/json");
RequestBody body = RequestBody.create(mediaType, "[]\\n");

// 创建请求
Request request = new Request.Builder()
  .url("https://${this.instance}:8080/v1/logs")
  .method("POST", body)
  .addHeader("Utm-Connection-Key", "${this.mask}")
  .addHeader("Utm-Log-Source", "${this.translateService.instant('appModule.guides.json.headers.logSourceValue')}")
  .addHeader("Content-Type", "application/json")
  .build();

// 执行请求
Response response = client.newCall(request).execute();
`;

  golangCode = `
package main

import (
  "fmt"
  "strings"
  "net/http"
  "io/ioutil"
)

func main() {
  // 定义 URL
  url := "https://${this.instance}:8080/v1/logs"
  method := "POST"

  // 定义请求载荷（将其替换为你的实际载荷）
  payload := strings.NewReader([])

  // 创建 HTTP 客户端
  client := &http.Client{}

  // 创建 HTTP 请求
  req, err := http.NewRequest(method, url, payload)

  if err != nil {
    fmt.Println(err)
    return
  }

  // 添加请求头
  req.Header.Add("Utm-Connection-Key", "${this.mask}")
  req.Header.Add("Utm-Log-Source", "${this.translateService.instant('appModule.guides.json.headers.logSourceValue')}")
  req.Header.Add("Content-Type", "application/json")

  // 发送请求
  res, err := client.Do(req)

  if err != nil {
    fmt.Println(err)
    return
  }

  defer res.Body.Close()

  // 读取并打印响应
  body, err := ioutil.ReadAll(res.Body)

  if err != nil {
    fmt.Println(err)
    return
  }

  fmt.Println(string(body))
}
`;

  nodeJsCode = `
var request = require('request');

// 定义请求选项
var options = {
  'method': 'POST',
  'url': 'https://${this.instance}:8080/v1/logs',
  'headers': {
    'Utm-Connection-Key': '${this.mask}',
    'Utm-Log-Source': '${this.translateService.instant('appModule.guides.json.headers.logSourceValue')}',
    'Content-Type': 'application/json'
  },
  // 定义请求体（将其替换为你的实际请求体）
  body: JSON.stringify([])
};

// 发送请求
request(options, function (error, response) {
  if (error) throw new Error(error);
});
`;

  powershellCode = `
# 定义请求头
$headers = New-Object "System.Collections.Generic.Dictionary[[String],[String]]"
$headers.Add("Utm-Connection-Key", "${this.mask}")
$headers.Add("Utm-Log-Source", "${this.translateService.instant('appModule.guides.json.headers.logSourceValue')}")
$headers.Add("Content-Type", "application/json")

# 定义请求体（将其替换为你的实际请求体）
$body = @"[]"@

# 发送请求并捕获响应
$response = Invoke-RestMethod 'https://${this.instance}:8080/v1/logs' -Method 'POST' -Headers $headers -Body $body

# 将响应转换为 JSON 并打印
$response | ConvertTo-Json
`;

  curlCode = `
  curl --location --request POST 'https://${this.instance}:8080/v1/logs' \\
  --header 'Utm-Connection-Key: ${this.mask}' \\
  --header 'Utm-Log-Source: ${this.translateService.instant('appModule.guides.json.headers.logSourceValue')}' \\
  --header 'Content-Type: application/json' \\
  --data '[]'
  `;
  token: string;
  view: 'python' | 'java' | 'javascript' | 'golang' | 'bash' | 'powershell' = 'python';
  exampleCode = `
  [
    {
        "timestamp": "2023-10-11T08:30:15.123Z",
        "level": "INFO",
        "message": "应用已成功启动。",
        "component": "Server",
        "module": "app.js",
        "source": "MyApp"
    }
  ]
  `;
  responseBody = `{"status": "已接收"}`;

  constructor(private federationConnectionService: FederationConnectionService,
              private translateService: TranslateService) {
    this.getToken();
  }

  ngOnInit() {
  }

  getToken() {
    this.federationConnectionService.getToken().subscribe(response => {
      if (response.body !== null && response.body !== '') {
        this.token = response.body;
      } else {
        this.token = '';
      }

    });
  }


  ngAfterViewInit() {
  }


}
