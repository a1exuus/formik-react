import { Formik, Form as FormikForm, Field, ErrorMessage } from "formik"
import * as yup from 'yup';

const validations = yup.object().shape({
    user: yup.string().email('Некорректный email').required('Обязательное поле'),
    password: yup.string().min(8, 'Минимум 8 символов').required('Обязательное поле'),
})

function Form({ handleSubmit }) {

    const handleValidate = (checkErrors, callback) => {
        checkErrors().then((errors) => {
            Object.keys(errors).forEach((key) => {
                callback(key);
            })
        })
    }

    const initialValues = {
        user: '',
        password: ''
    }

    return (
        <Formik initialValues={initialValues} validationSchema={validations} onSubmit={handleSubmit}>
            {({ isValid, setFieldTouched, validateForm }) => (
                <FormikForm className="Form">
                    <h1 className="Form-Welcome">Welcome</h1>
                    <h2 className="Form-Info">Type your user and password to access the system</h2>
                    
                    <div className="Form-Group">
                        <Field type="text" name="user" placeholder='User' className="Form-Field" />
                        <ErrorMessage className="Form-Error" component='span' name="user" />
                    </div>
                    
                    <div className="Form-Group">
                        <Field type="password" name='password' placeholder='Password' className="Form-Field" />
                        <ErrorMessage className="Form-Error" component='span' name="password" />
                    </div>
                    
                    <button className="Form-Btn" type="submit" disabled={!isValid}>
                        Login
                    </button>
                    
                    <button 
                        className="Form-Btn" 
                        type="button" 
                        onClick={() => handleValidate(validateForm, setFieldTouched)}
                    >
                        Validate
                    </button>
                </FormikForm>
            )}
        </Formik>
    )
}

export default Form