/**
 * 게시판 설정 파일
 * -----------------------------------------------------------
 * Apps Script 를 새로 배포해서 URL 이 바뀌면 이 파일만 고치면 됩니다.
 * index.html 은 건드릴 필요가 없습니다.
 */
window.APP_CONFIG = {

  /** Apps Script 웹앱 배포 URL (.../exec 로 끝나야 합니다) */
  API_URL: 'https://script.google.com/macros/s/AKfycbwtu7sk5uiY0HCXhRE2ZQ4ZGJTT6C_jEThXDX5SWFL3j3fkz_cF9qeORssbM19tJYc3/exec',

  /**
   * 배경 이미지 경로 (index.html 기준 상대경로).
   * 여러 개를 적으면 앞에서부터 찾아 먼저 성공한 파일을 씁니다.
   * 사용하지 않으려면 '' 또는 [] 로 비워 두세요.
   *
   * 한글 파일명은 운영체제에 따라 저장되는 방식이 달라(NFC/NFD) 404 가 날 수 있습니다.
   * 가능하면 bg.jpg 처럼 영문 이름을 쓰시길 권합니다.
   */
  BG_IMAGE_URL: ['bg.jpg', '현사옥.jpg', 'assets/bg.jpg']

};
