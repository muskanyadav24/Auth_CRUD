import { useState, useEffect } from "react";
import Container from 'react-bootstrap/Container';
import { getRec } from "../../../utils/localStorage";

const Crud = () => {
    const [forInput, setForInput] = useState({ name: '', email: '', address: '', city: '' })
    const [data, setData] = useState(getRec());
    const [isEdit, setIsEdit] = useState(false);
    const [isDelete, setIsDelete] = useState(false);


    const handleInputChange = (e) => {
        setForInput({ ...forInput, [e.target.name]: e.target.value })
    }

    // clear all records
    const handleClear = (e) => {
        localStorage.removeItem('records');
        setData([]);
    }

    // edit record or update record
    const handleEdit = (id) => {
        console.log("id", id);

        let records = getRec();

        let singleRec = records.find((rec) => {
            return rec.id === id;
        });

        console.log("singleRec", singleRec);

        // setForInput(singleRec);
        setIsEdit(true);

        setForInput(singleRec);
    }

    const handleUpdate = (e) => {
        e.preventDefault();

        let records = getRec();

        let updatedRecords = records.map((rec) => {
            if (rec.id === forInput.id) {
                return forInput;
            }
            return rec;
        });

        setData(updatedRecords);
        setIsEdit(false);
        setForInput({ name: '', email: '', address: '', city: '' });
    }

    // delete record
    const handleDelete = (id) => {
        console.log("id", id);

        let deleteRec = data.find((d) => {
            return d.id != id;
        });
        console.log("deleteRec", deleteRec);

        setIsDelete(deleteRec);
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        let obj = {
            ...forInput,
            id: Date.now()
        }

        setData([...data, obj]);

        alert('Record added successfully');

        setForInput({ name: '', email: '', address: '', city: '' });
    }

    useEffect(() => {
        localStorage.setItem('records', JSON.stringify(data));
    }, [data]);

    return (

        <>
            <Container>

                {
                    isEdit ? <>
                        <h2>Edit Record</h2>
                        <form className="row g-3" onSubmit={handleUpdate}>
                            <div className="col-md-6">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text" className="form-control" id="name" placeholder="Enter your name" name="name" value={forInput.name} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" placeholder="Enter your email" name="email" value={forInput.email} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="address" className="form-label">Address</label>
                                <input type="text" className="form-control" id="address" placeholder="Enter your address" name="address" value={forInput.address} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="city" className="form-label">City</label>
                                <select className="form-select" id="city" placeholder="Select your city" name="city" value={forInput.city} onChange={handleInputChange} required>
                                    <option value="">Select City</option>
                                    <option value="Surat">Surat</option>
                                    <option value="Ahmedabad">Ahmedabad</option>
                                    <option value="Vadodara">Vadodara</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <button type="submit" className="btn btn-primary">Update</button>
                            </div>
                        </form>
                    </> : <>
                        <h2>Add Record</h2>
                        <form className="row g-3" onSubmit={handleSubmit}>
                            <div className="col-md-6">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text" className="form-control" id="name" placeholder="Enter your name" name="name" value={forInput.name} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" className="form-control" id="email" placeholder="Enter your email" name="email" value={forInput.email} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="address" className="form-label">Address</label>
                                <input type="text" className="form-control" id="address" placeholder="Enter your address" name="address" value={forInput.address} onChange={handleInputChange} required />
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="city" className="form-label">City</label>
                                <select className="form-select" id="city" placeholder="Select your city" name="city" value={forInput.city} onChange={handleInputChange} required>
                                    <option value="">Select City</option>
                                    <option value="Surat">Surat</option>
                                    <option value="Ahmedabad">Ahmedabad</option>
                                    <option value="Vadodara">Vadodara</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <button type="submit" className="btn btn-primary">Submit</button>
                            </div>
                        </form>
                    </>
                }

                <button onClick={handleClear}>
                    Clear All
                </button>

                <br />
                <br />
                <hr />
                <br />

                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>City</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((d, index) => (
                            <tr key={index + 1}>
                                <td>{d.name}</td>
                                <td>{d.email}</td>
                                <td>{d.address}</td>
                                <td>{d.city}</td>
                                <td>
                                    <button className="btn btn-primary" onClick={(e) => handleEdit(d.id)}>Edit</button>
                                    <button className="btn btn-danger" onClick={() => handleDelete(index)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </Container>
        </>


    )
}

export default Crud;


// <Container>
//     <h1 className="text-center my-4">React CRUD Operations</h1>
//     <Form onSubmit={handleSubmit}>
//         <Form.Group className="mb-3" controlId="formBasicName">
//             <Form.Label>Name</Form.Label>
//             <Form.Control type="text" placeholder="Enter name" value={forInput.name} onChange={handleInputChange}/>
//         </Form.Group>

//         <Form.Group className="mb-3" controlId="formBasicEmail">
//             <Form.Label>Email address</Form.Label>
//             <Form.Control type="email" placeholder="Enter email" value={forInput.email} onChange={handleInputChange}/>
//         </Form.Group>

//         <Form.Group className="mb-3" controlId="formBasicAddress">
//             <Form.Label>Address</Form.Label>
//             <Form.Control type="text" placeholder="Enter address" value={forInput.address} onChange={handleInputChange}/>
//         </Form.Group>

//         <Form.Group className="mb-3" controlId="formBasicCity">
//             <Form.Label>City</Form.Label>
//             <Form.Select aria-label="Default select example" value={forInput.city} onChange={handleInputChange}>
//                 <option>Open this select menu</option>
//                 <option value="Surat">Surat</option>
//                 <option value="Ahmedabad">Ahmedabad</option>
//                 <option value="Vadodara">Vadodara</option>
//             </Form.Select>
//         </Form.Group>

//         <Button variant="primary" type="submit">
//             Submit
//         </Button>
//     </Form>
// </Container>