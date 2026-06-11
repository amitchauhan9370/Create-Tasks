const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

app.get('/',(req,res)=>{
    fs.readdir(`./files`,(err,files) =>{
        res.render('index' , {files:files});
    })
});

app.get('/files/:filename',(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,"Utf-8",(err,filedata) =>{
    res.render("show",{filename:req.params.filename, filedata:filedata});
    });
});


app.get('/edit/:filename',(req,res)=>{
   res.render('edit', {filename: req.params.filename});
});


app.post('/edit' ,(req,res)=>{
   fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`,(err)=>{
    res.redirect('/');
   });
});

app.post('/delete', (req, res) => {
    fs.unlink(`./files/${req.body.filename}`, (err) => {
        if (err) {
            console.log(err);
            return res.send("Delete Failed");
        }
        res.redirect('/');
    });
});

app.post('/create',(req,res)=>{
   fs.writeFile(`./files/${req.body.title.split('').join('')}.txt`, req.body.details, (err) =>{
   res.redirect("/");
   });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on ${port}`);
});