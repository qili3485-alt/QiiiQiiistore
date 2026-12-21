// P1 is displayed at its original aspect ratio. Keep the mask in source pixels.
function sellerSpread(){
 return `<section class="sellerFeature" aria-label="Kianna · Seller">
 <div class="sellerTitle"><h2>Meet the <span>Seller</span></h2>
 <p>Meet the girl behind QiiiQiii’s Store.</p></div>
 <div class="spread">
 <div class="photoBar" aria-hidden="true"><i></i> KIANNA.JPG <span>✧</span></div>
 <div class="sellerArtwork"><svg class="paper" role="img" aria-label="Kianna 双手托腮，身后是樱花与蓝天，左侧是花体签名和粉色相机" viewBox="0 0 1881 836">
 <defs>
 <path id="cheekEdge" d="M638 934 Q649 886 646 842 Q642 812 653 771 Q656 740 675 702 L683 672 L696 651 L676 666 Q708 633 732 616 Q757 583 827 576 Q862 553 925 580 Q965 598 993 653 L1007 668 L1005 695 L1023 701 L1027 761 Q1037 832 1025 903 L1026 950 Q1051 961 1087 982 C1146 1006 1280 1014 1393 1019 Q1494 1024 1542 1036 V1203 Q1449 1221 1304 1246 L1290 1238 L1295 1269 L1285 1285 L1272 1280 L1261 1294 L1251 1288 Q1224 1289 1201 1280 L1151 1344 Q1151 1368 1169 1395 Q1187 1432 1150 1465 Q1140 1493 1180 1551 Q1205 1591 1181 1639 L980 1735 H536 L576 1650 L569 1558 L537 1476 L521 1386 L517 1333 L509 1300 L464 1245 L406 1265 L381 1253 L366 1220 Q207 1220 155 1214 L85 1203 Q49 1199 29 1155 Q27 1101 74 1079 C151 1044 220 1033 340 1018 Q507 993 581 966 Z"/>
 <clipPath id="cheekMask"><use href="#cheekEdge"/></clipPath>
 <path id="wink" d="M0-34 Q4-4 25 0 Q4 2 0 34 Q-4 3-25 0 Q-4-3 0-34Z"/>
 </defs>
 <image href="assets/images/seller-sky.png" width="1881" height="836"/>
 <g class="snaps" transform="translate(843 -363) scale(.75)">
 <use href="#cheekEdge" fill="white" stroke="white" stroke-linejoin="round" stroke-width="18"/>
 <image href="assets/images/seller-cheeks.webp" width="1536" height="2048" clip-path="url(#cheekMask)"/>
 </g>
 <g fill="#f271a7" stroke="white" stroke-width="6" stroke-linejoin="round">
 <path d="M1271 153 L1234 118 Q1234 105 1257 101 L1281 148 Z M1259 167 L1208 157 Q1202 148 1215 133 L1263 158 Z M1295 136 L1278 87 Q1281 79 1302 85 L1305 134Z" transform="rotate(4 1270 150)"/>
 <use href="#wink" transform="translate(1696 280) scale(1.05)"/>
 <use href="#wink" transform="translate(1741 248) scale(.52)" fill="#fff4a8"/>
 <use href="#wink" transform="translate(1057 337) scale(.72)" fill="#ffdb72"/>
 <use href="#wink" transform="translate(1100 297) scale(.50)"/>
 </g>
 <image class="signature" href="assets/images/kianna-type.png" x="122" y="237" width="750" height="250" transform="rotate(-6 497 362)"/>
 </svg>
 <div class="meet">
 <button type="button" onclick="seller()"><svg viewBox="0 0 26 24" aria-hidden="true"><path d="M13 22C9 18 1 13 1 7A6 6 0 0 1 13 6A6 6 0 0 1 25 7C25 13 17 18 13 22Z"/></svg>About me</button>
 <a href="mailto:2799854043@qq.com"><svg viewBox="0 0 28 24" aria-hidden="true"><rect x="1" y="3" width="26" height="18" rx="2"/><path d="M2 5L14 14L26 5" fill="none" stroke="white" stroke-width="2"/></svg>Contact</a>
 </div></div></div></section>`
}
