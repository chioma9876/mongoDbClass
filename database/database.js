const mongoose = require('mongoose')

const srvUri = 'mongodb+srv://nnachetachioma47_db_user:qg9bCNhUkJqRZZwX@cluster0.mrhqqfq.mongodb.net/myDB?retryWrites=true&w=majority'

// Non-SRV URI built from SRV lookup results — TLS enabled
const nonSrvUri = 'mongodb://nnachetachioma47_db_user:qg9bCNhUkJqRZZwX@ac-8vhugot-shard-00-00.mrhqqfq.mongodb.net:27017,ac-8vhugot-shard-00-01.mrhqqfq.mongodb.net:27017,ac-8vhugot-shard-00-02.mrhqqfq.mongodb.net:27017/myDB?tls=true&authSource=admin&retryWrites=true&w=majority'

mongoose.connect(nonSrvUri)
    .then(() => console.log('Database connected successfully'))
    .catch((error)=> {console.error('Database connection failed:', error.message)})



        
// async function connectWithFallback() {
//     try {
//         await mongoose.connect(srvUri)
//         console.log('Database connected successfully (SRV)')
//     } catch (err) {
//         console.error('SRV connection failed:', err.message)
//         console.log('Attempting non-SRV connection...')
//         try {
//             await mongoose.connect(nonSrvUri)
//             console.log('Database connected successfully (non-SRV)')
//         } catch (err2) {
//             console.error('Non-SRV connection failed:', err2.message)
//             process.exit(1)
//         }
//     }
// }

// connectWithFallback()
