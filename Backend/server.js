import app from "./app.js";
import { mongodb_server } from "./src/config/db.config.js";
import { ENV } from "./src/config/env.config.js";


// //  Starting mongo db server
// mongodb_server();

// // Starting Node server
// app.listen(ENV.PORT, () => {
//     console.log(`Success: Node server started on PORT: ${ENV.PORT}`);
// });

// ----------------------------------------------------------------------------------------------------------
// Another way - Some application starts from mongodb connection and then start node server
// Starting mongo db server
mongodb_server().then(() => {

    // Starting Node server
    app.listen(ENV.PORT, () => {
        console.log(`Success: Node server started on PORT: ${ENV.PORT}`);
    })
})