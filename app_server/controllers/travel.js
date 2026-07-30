const request = require('request');

const apiOptions = {
    server: 'http://localhost:3000'
};

if (process.env.NODE_ENV === 'production') {
    apiOptions.server = '';
}

const travel = (req, res) => {
    const path = '/api/trips';

    request(
        apiOptions.server + path,
        (err, response, body) => {
            let trips = [];

            if (!err && response.statusCode === 200) {
                trips = JSON.parse(body);
            }

            res.render('travel', {
                title: 'Travel',
                trips
            });
        }
    );
};

module.exports = {
    travel
};