import uuidv4 from "@/utils/uuidv4";

export default create;

function create() {
    return {

        // uuid
        visitor_uuid: uuidv4(),

        // Name
        name: "",

        // role
        role: "",
       
    };
}
