const b=require('bcryptjs');const p=process.argv[2];if(!p){console.log('Usage: npm run hash -- "password"');process.exit(1)}
console.log('ADMIN_PASSWORD_HASH='+b.hashSync(p,12).replace(/\$/g,'\\$'));
