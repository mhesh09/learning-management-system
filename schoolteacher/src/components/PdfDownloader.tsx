import {useEffect,useRef,useState} from 'react'
import {getDocument,GlobalWorkerOptions,version} from 'pdfjs-dist'
import * as pdfjsLib from 'pdfjs-dist';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import LocalPrintshopIcon from '@mui/icons-material/LocalPrintshop';
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

const PdfViewerAndPrint = ({ pdfUrl }) => {
  const [isLoading, setIsLoading] = useState(false);
  
    
  const handlePrint = async () => {
    setIsLoading(true);

    const loadingTask = getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    const imageUrls = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });

      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const context = canvas.getContext('2d');

      await page.render({ canvasContext: context, viewport }).promise;
      imageUrls.push(canvas.toDataURL('image/png'));
    }

        // Print the images
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
          <html>
            <head><title>Print PDF</title></head>
            <body style="margin:0;padding:0;">
              ${imageUrls.map(src => `<img src="${src}" style="width:100%; page-break-after: always;" />`).join('')}
              <script>
                window.onload = function() {
                  setTimeout(function() {
                    window.print();
                    window.close();
                  }, 500);
                };
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
        setIsLoading(false);
        };

  return (
            <>

            <MenuItem onClick={handlePrint} sx={{paddingX:'10px',paddingY:'3px'}}>
              <ListItemIcon>
                <LocalPrintshopIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Print 
              {isLoading ? (
                <span
                  className="spinner"
                  style={{
                    marginLeft:'5px',
                    width: '20px',
                    height: '20px',
                    border: '3px solid #ccc',
                    borderTop: '3px solid #000',
                    borderRadius: '50%',
                    display: 'inline-block',
                    animation: 'spin 1s linear infinite',
                  }}
                />
              ) : (
                ''
              )}

              </ListItemText>
            </MenuItem>

              {/* <a onClick={handlePrint}
              style={{marginLeft:'10px',cursor: 'pointer'}}
              
              ><LocalPrintshopIcon/>
            
             
            
            </a> */}

            <style>
              {`
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}
            </style>
          </>
              );
};

export default PdfViewerAndPrint;