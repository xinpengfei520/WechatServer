// 引入 express 模块
const express = require('express');
// 引入 sha1 模块
const sha1 = require('sha1');

// 创建 APP 应用对象
const app = express();

// 定义配置对象
const config = {
    token: 'xinpengfei520',
    appID: 'wx11a9bdd4caf72f10',
    appsecret: '5d55a5f58a908d15bfed95c05de37413'
};

// 验证服务器的有效性
app.use((req, res, next) => {
    // 微信服务器提交的参数
    console.log(req.query);

    /*
     * { signature: 'c18569c0dc29ebd48565c60a9fd4bef8ddc2ba11', // 微信的加密签名
     * echostr: '5210034450199734263', // 微信的随机字符串
     * timestamp: '1553179669', // 微信的发送时间戳
     * nonce: '1757653135' } // 微信的随机数字
     */

    const {signature, echostr, timestamp, nonce} = req.query;
    const {token} = config;

    const arr = [timestamp, nonce, token];
    const arrSort = arr.sort();
    console.log(arrSort);

    const str = arr.join('');
    console.log(str);
    const sha1Str = sha1(str);
    console.log(sha1Str);

    if (sha1Str === signature) {
        res.send(echostr);
    } else {
        res.end('error');
    }
});

// 监听端口号
app.listen(3000, () => {
    console.log('服务器启动成功了~')
});