// Task 3: usePromise (Easy)
// Show the user when the promise is fulfilled.
//
// - loadUser() returns a promise. You do not need to change it.
// - Log "Loading...".
// - When the user arrives, log "User: " and the name. Use then.
//
// Expected result:
// Loading...
// User: Aisha

function loadUser() {
  return new Promise((resolve,reject) => {
    setTimeout(() => resolve({ id: 1, name: "Aisha" }), 300);
    setTimeout(()=> reject (new Error('Error Message')))
  });
}

// your code
loadUser().then((u)=> console.log(`User : ${u.name}`))
          .catch(()=> console.log(error.message))
          .finally(()=>console.log('Done'))
          
console.log("Loading ...")