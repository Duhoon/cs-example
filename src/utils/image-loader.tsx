import { IImage } from "@cornerstonejs/core/types";
import axios from "axios";

const fetchData = async (): Promise<ArrayBuffer> => {
    try {
        const response = await axios.get( "/dummy.dcm",{
            responseType: "arraybuffer"
        });
        return response.data;
    } catch(error) {
        return new ArrayBuffer();
    }
}

export async function loadImage() {
    const imageBuffer = await fetchData()

    const image = createImageObject(imageBuffer);

    
}