import {getAllInterviewReports,generateInterviewReport,getInterviewReportById,generateResumePdf} from "../services/interview.api"
import {useContext,useEffect} from "react"
import {InterviewContext} from "../interview.context"
export const useInterview = ()=>{
    const context = useContext(InterviewContext);
    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }
    const{loading,setLoading,report,setReport,reportsList,setReportsList} = context;

    const generateReport = async ({jobDescription,selfDescription,resume})=>{
            setLoading(true);
           
            try{
                let reponse = await generateInterviewReport({jobDescription,selfDescription,resume});
                setReport(reponse.interviewReport);
                return reponse.interviewReport;
            }
            catch(error){
                console.error("Error generating interview report:",error);
            }
            finally{
                setLoading(false);
            }
            

    }
    const getReportById = async (id)=>{
        setLoading(true);
    
        try{
            let response = await getInterviewReportById(id);
            setReport(response.interviewReport);
            return response.interviewReport
        }
        catch(error){
            console.error("Error fetching interview report:",error);
        }
        finally{
            setLoading(false);
        }
        
    }
    const getAllReports = async ()=>{
        setLoading(true);
        try{
            let response = await getAllInterviewReports();
            setReportsList(response.interviewReports);
            return response.interviewReports;
        }
        catch(error){
            console.error("Error fetching interview reports:",error);
        }
        finally{
            setLoading(false);
        }
        
    }
    const generatePdf = async ({interviewId})=>{
        setLoading(true);
        try{
            let response = await generateResumePdf({interviewId});
            const url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `resume_${interviewId}.pdf`);
            document.body.appendChild(link);
            link.click();
        }
        catch(error){
            console.error("Error generating resume PDF:",error);
        }
        finally{
            setLoading(false);
        }
    }
    return {
        loading,
        report, 
        reportsList,
        generateReport,
        getReportById,
        getAllReports,
        generatePdf
    }
}