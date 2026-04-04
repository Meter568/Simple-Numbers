const MAX_ITER = 100;

outer: for(let i = 2; i <= MAX_ITER; i++){
    for(let j = 2; j < i; j++){
        if(i % j === 0){
            continue outer;
        }
    }
    console.log(i);
};