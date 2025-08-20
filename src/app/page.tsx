"use client"

import { useEffect, useRef } from "react"
import { 
    RenderingEngine, 
    Enums, 
    imageLoader, 
    StackViewport, 
    init as csCoreInit 
} from "@cornerstonejs/core";
import { init as csToolInit } from "@cornerstonejs/tools";
import { init as dicomImageLoaderInit } from "@cornerstonejs/dicom-image-loader";
// import dicomImageLoader from "@cornerstonejs/dicom-image-loader";
import { PublicViewportInput } from "@cornerstonejs/core/types";
import axios from "axios";

async function loadDCMFile(): Promise<ArrayBuffer> {
    try {
        const response = await axios.get('/dummy.dcm', {
            responseType: "arraybuffer",
        });

        return response.data;
    } catch(err) {
        console.log("DCM 파일을 불러오는 데 실패했습니다.");

        return new ArrayBuffer();
    }
}

function TestPage() {
    const viewerElement = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const setup = async () => {
            console.log(viewerElement.current)
            if (!window.document) {
                console.log("브라우저 환경이 아님.")
            }

            if (!viewerElement.current) {
                console.log("아직 뷰어 엘리먼트가 초기화가 안됨")
            }

            if (window.document && viewerElement.current) {
                csCoreInit();
                csToolInit();

                dicomImageLoaderInit({
                    maxWebWorkers: 1
                });

                const dcmFile = await loadDCMFile()

                const renderingEngineId = "viewerEngine";
                const renderingEngine = new RenderingEngine(renderingEngineId);

                const viewportId = "MEDICAL_IMAGE_VIEWER";

                const viewportInput: PublicViewportInput = {
                    viewportId,
                    element: viewerElement.current,
                    type: Enums.ViewportType.ORTHOGRAPHIC,
                };

                renderingEngine.enableElement(viewportInput);

                const viewport = renderingEngine.getViewport(viewportId);
                viewport.render();
            }
        }

        setup()
    }, [viewerElement])

    return (
        <div
            ref={viewerElement}
            style={{
                width: "512px",
                height: "512px",
                backgroundColor: "#000",
            }}
        ></div>
    )
}

export default TestPage;
