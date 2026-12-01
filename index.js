import { createServer } from 'node:http';

const port = 3000;

const server = createServer((req, res) => {
    const { headers, method, url } = req;
    let body = [];
    req
      .on('error', err => {
        console.error(err);
      })
      .on('data', chunk => {
        body.push(chunk);
      })
      .on('end', () => {
        body = Buffer.concat(body).toString();
        res.on('error', err => {
          console.error(err);
        });

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        const responseBody = { headers, method, url, body };
        res.write(JSON.stringify(responseBody));
        res.end();
       });
})

async function main() {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();
    console.log(data);
}

main();

server.listen(port,()=>{
    console.log(`Server running at ${port}`);
})