import {UTM_FONT_FAMILY} from 'src/app/shared/constants/font.constant';

export class TextStyle {
  fontSize?: number;
  fontFamily?: string;


  constructor(fontSize?: number, fontFamily?: string) {
    this.fontSize = fontSize ? fontSize : 12;
    this.fontFamily = fontFamily ? fontFamily : UTM_FONT_FAMILY;
  }
}
