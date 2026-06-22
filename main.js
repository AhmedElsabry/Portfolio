function list()
{   
  document.getElementById("nav_ul").style.flexFlow="column"
  document.getElementById("nav_ul").style.alignItems="end"
  document.getElementById("nav_ul").style.gap="20px"
  document.getElementById("nav_ul").style.backgroundColor="white"
  document.getElementById("nav_ul").style.paddingTop="0"
}


document.getElementById('downloadCvBtn').addEventListener('click', function ()
{
    const link = document.createElement('a');
    link.href = 'Ahmed_Elsabry_CV.pdf';
    link.download = 'My-CV.pdf'; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
);

document.getElementById('contactBtn').addEventListener('click', function () {
    window.location.href = 'mailto:a.elsabry2546@su.edu.eg?';
  });


