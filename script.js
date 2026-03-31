
let product=[];
let Up=-1;

function Add(){
    let code=parseInt(document.getElementById("txtcode").value);
    let name=document.getElementById("txtname").value;
    let qty=parseInt(document.getElementById("txtqty").value);
    let price=parseFloat(document.getElementById("txtprice").value);

    if(Up===-1){
//Create Obj Array
     let pro={
        code:code,
        name:name,
        qty:qty,
        price:price
    }
      product.push(pro);
    }else{
        product[Up].code=code;
        product[Up].name=name;
        product[Up].qty=qty;
        product[Up].price=price;
        Up=-1;
    }


   //calling Function
    Show();
}
function Show(){

    let row="";
    for(let i=0;i<product.length;i++){
        row+=`
           <tr>
                <td>${product[i].code}</td>
                <td>${product[i].name}</td>
                <td>${product[i].qty}</td>
                <td>${product[i].price}</td>
                <td>
                    <button class="btn btn-warning" onclick="Update(${i})" data-bs-toggle="modal" data-bs-target="#exampleModal">Update</button>
                    <button class="btn btn-danger" onclick="Delete(${i})">Delete</button>
                </td>
            </tr>
        `;
    }
    document.getElementById("datas").innerHTML=row;
}
function Delete(index){
    product.splice(index,1);
    Show();
}
function Update(index){
    Up=index;

    document.getElementById("txtcode").value=product[index].code;   
    document.getElementById("txtname").value=product[index].name;   
    document.getElementById("txtqty").value=product[index].qty;   
    document.getElementById("txtprice").value=product[index].price;   
}