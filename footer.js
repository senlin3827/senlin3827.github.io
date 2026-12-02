document.write(`
<style>
.footer{font-size:14px;color:#555;margin-top:40px;border-top:1px solid #eee;padding-top:20px;text-align:center}
.footer a{color:#1e3a5f;text-decoration:none;margin:0 8px;font-weight:bold}
.footer a:hover{text-decoration:underline}
</style>
<div class="footer">
<p>Disclaimer: This calculator provides estimates only. Not tax, legal, or financial advice.</p >
<p>
<a href="index.html">Home</a > | 
<a href="california.html">California</a > | 
<a href="texas.html">Texas</a > | 
<a href="newyork.html">New York</a > | 
<a href="new-york-city-paycheck-calculator.html" style="color:#d97706;">NYC Tax Calc</a > | 
<a href="florida.html">Florida</a > | 
<a href="washington.html">Washington</a > | 
<a href="illinois.html">Illinois</a > | 
<a href="pennsylvania.html">Pennsylvania</a > | 
<a href="ohio.html">Ohio</a > | 
<a href="northcarolina.html">North Carolina</a > | 
<a href="georgia.html">Georgia</a > | 
<a href="michigan.html">Michigan</a > | 
<a href="arizona.html">Arizona</a > | 
<a href="massachusetts.html">Massachusetts</a > | 
<a href="newjersey.html">New Jersey</a > | 
<a href="virginia.html">Virginia</a > | 
<a href="nevada.html">Nevada</a > |
<a href="privacy.htm">Privacy Policy</a > | 
<a href="about.htm">About Us</a > | 
<a href="contact.htm">Contact Us</a >
<strong>State Comparisons:</strong><br>
<a href="california-vs-texas.html" style="color:#d97706;">CA vs TX</a> | 
<a href="new-york-vs-florida.html" style="color:#d97706;">NY vs FL</a> | 
<a href="california-vs-nevada.html" style="color:#d97706;">CA vs NV</a> | 
<a href="illinois-vs-texas.html" style="color:#d97706;">IL vs TX</a> | 
<a href="washington-vs-california.html" style="color:#d97706;">WA vs CA</a>
<br><br>
<span style="font-size:12px; color:#999;">Developers: <a href="embed.html" style="color:#999; text-decoration:underline;">Embed our Calculator on your site</a></span>
</p >
</div>
`);

// === 动态加载 Adsterra 广告 (已加入防劫持隔离) ===
var adIframe = document.createElement('iframe');
adIframe.style.width = '100%';
adIframe.style.height = '280px';
adIframe.style.border = 'none';
// 关键：沙盒权限，禁止劫持主页面
adIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
adIframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');

// 用 srcdoc 把广告代码塞进独立的容器里
adIframe.srcdoc = `
    <!DOCTYPE html>
    <html>
    <head><style>body{margin:0;padding:0;overflow:hidden;}</style></head>
    <body>
        <script async="async" data-cfasync="false" src="https://bauval.org/21/fcec26b394de33bad7e95f937766820d"><\/script>
        <div id="container-fcec26b394de33bad7e95f937766820d"></div>
        <script data-cfasync="false" src="https://bauval.org/14/0ed07f891aed8833556c6d7ef2664043"><\/script>
    </body>
    </html>
`;

document.body.appendChild(adIframe);

// === 全站统一加载 百度统计 ===
var _hmt = _hmt || [];
(function() {
  var hm = document.createElement("script");
  hm.src = "https://hm.baidu.com/hm.js?3366ba8d29550db165b585b128c503b5";
  var s = document.getElementsByTagName("script")[0]; 
  s.parentNode.insertBefore(hm, s);
})();
