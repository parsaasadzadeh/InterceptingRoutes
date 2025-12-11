import LoginForm from "@/app/components/LoginForm";
import Modal from "@/app/components/Modal";

export default function Login(){
    return(
       <>
       <Modal>
       <LoginForm inModal/>
       </Modal>
       </>
    )
}