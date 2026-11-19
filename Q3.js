const fs = require('fs');
fs.writeFile('example.txt', 'Hello world!', (err) => {
    if (err) throw err;
    console.log('File created!');

    fs.readFile('example.txt', 'utf8', (err, data) => {
        if (err) throw err;

        console.log('File content:', data);

        fs.appendFile('example.txt', '\nThis is the appended content.', (err) => {
            if (err) throw err;

            console.log('Content appended to the file!');

            fs.unlink('example.txt', (err) => {
                if (err) throw err;

                console.log('File deleted!');
            });
        });
    });
});

