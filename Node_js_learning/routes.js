const fs = require('fs');

const requestHandler = (req, res)=> {
  
    const url = req.url;
    const method = req.method;

    if(url === '/'){
        res.setHeader('Content-Type', 'text/html');
        res.write('<h1>Form Details</h1>'); 
        res.write('<form action="/message" method="POST"><input type="text" name="message"><input type="submit" value="Send"></form>');   
        return res.end();
    }

    if(url === '/message' && method === 'POST'){

        const body = [];

        req.on('data', (chunk)=>{
            body.push(chunk);
        })


        req.on('end', ()=>{
            console.log("data received");
            const parsed = Buffer.concat(body).toString();
            const msg = parsed.split('=');
            fs.writeFileSync('message.txt', msg[1]);
        });

        
        fs.writeFileSync('message.txt', 'Dharsan was here!');
        console.log("data received manually");
        res.setHeader('Location', '/');
        res.statusCode = 302;
        return res.end();
    }

    res.setHeader('Content-Type', 'text/html');
    res.write('<h1>Hello World!</h1>');
    res.end();
}


// module.exports = {
//     handler:requestHandler, someText: 'printing some text'
// };

// exports.handler = requestHandler;
// exports.someText = 'printing some text';

module.exports.handler = requestHandler;
module.exports.someText = 'printing some text';