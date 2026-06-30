
import productApi from "@/api/product.api";

export default {

async getProducts(){

return await productApi.getAll();

}

};

