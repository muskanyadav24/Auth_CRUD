import { useState, useEffect } from "react";
import Container from 'react-bootstrap/Container';
import { getRec } from "../../../utils/localStorage";

const Crud = () => {

    const [forInput, setForInput] = useState({
        name: '',
        email: '',
        address: '',
        city: ''
    });

    const [data, setData] = useState(getRec());

    const [deletedData, setDeletedData] = useState(
        JSON.parse(localStorage.getItem('deletedRecords')) || []
    );

    const [isEdit, setIsEdit] = useState(false);

    // input change
    const handleInputChange = (e) => {
        setForInput({ ...forInput, [e.target.name]: e.target.value });
    };

    // clear all
    const handleClear = () => {
        localStorage.removeItem('records');
        localStorage.removeItem('deletedRecords');
        setData([]);
        setDeletedData([]);
    };

    // ADD
    const handleSubmit = (e) => {
        e.preventDefault();

        let obj = {
            ...forInput,
            id: Date.now()
        };

        setData([...data, obj]);

        setForInput({ name: '', email: '', address: '', city: '' });
    };

    // EDIT
    const handleEdit = (id) => {
        let records = getRec();

        let singleRec = records.find((rec) => rec.id === id);

        setIsEdit(true);
        setForInput(singleRec);
    };

    // UPDATE
    const handleUpdate = (e) => {
        e.preventDefault();

        let updatedRecords = data.map((rec) => {
            if (rec.id === forInput.id) {
                return forInput;
            }
            return rec;
        });

        setData(updatedRecords);
        setIsEdit(false);
        setForInput({ name: '', email: '', address: '', city: '' });
    };

    // DELETE → move to trash
    const handleDelete = (id) => {

        const recordToDelete = data.find(d => d.id === id);

        const updatedData = data.filter(d => d.id !== id);

        setData(updatedData);

        setDeletedData([...deletedData, recordToDelete]);
    };

    // RESTORE
    const handleRestore = (id) => {

        const recordToRestore = deletedData.find(d => d.id === id);

        setDeletedData(deletedData.filter(d => d.id !== id));

        setData([...data, recordToRestore]);
    };

    // RESTORE + EDIT
    const handleRestoreEdit = (id) => {

        const record = deletedData.find(d => d.id === id);

        setDeletedData(deletedData.filter(d => d.id !== id));

        setData([...data, record]);

        setIsEdit(true);
        setForInput(record);
    };

    // save main data
    useEffect(() => {
        localStorage.setItem('records', JSON.stringify(data));
    }, [data]);

    // save deleted data
    useEffect(() => {
        localStorage.setItem('deletedRecords', JSON.stringify(deletedData));
    }, [deletedData]);

    return (
        <>
            <Container>

                {/* FORM */}
                {
                    isEdit ? <>
                        <h2>Edit Record</h2>
                        <form className="row g-3" onSubmit={handleUpdate}>
                            <div className="col-md-6">
                                <input type="text" className="form-control" name="name" value={forInput.name} onChange={handleInputChange} placeholder="Name" required />
                            </div>

                            <div className="col-md-6">
                                <input type="email" className="form-control" name="email" value={forInput.email} onChange={handleInputChange} placeholder="Email" required />
                            </div>

                            <div className="col-md-6">
                                <input type="text" className="form-control" name="address" value={forInput.address} onChange={handleInputChange} placeholder="Address" required />
                            </div>

                            <div className="col-md-6">
                                <select className="form-select" name="city" value={forInput.city} onChange={handleInputChange} required>
                                    <option value="">Select City</option>
                                    <option value="Surat">Surat</option>
                                    <option value="Ahmedabad">Ahmedabad</option>
                                    <option value="Vadodara">Vadodara</option>
                                </select>
                            </div>

                            <div className="col-12">
                                <button className="btn btn-primary">Update</button>
                            </div>
                        </form>
                    </> : <>
                        <h2>Add Record</h2>
                        <form className="row g-3" onSubmit={handleSubmit}>
                            <div className="col-md-6">
                                <input type="text" className="form-control" name="name" value={forInput.name} onChange={handleInputChange} placeholder="Name" required />
                            </div>

                            <div className="col-md-6">
                                <input type="email" className="form-control" name="email" value={forInput.email} onChange={handleInputChange} placeholder="Email" required />
                            </div>

                            <div className="col-md-6">
                                <input type="text" className="form-control" name="address" value={forInput.address} onChange={handleInputChange} placeholder="Address" required />
                            </div>

                            <div className="col-md-6">
                                <select className="form-select" name="city" value={forInput.city} onChange={handleInputChange} required>
                                    <option value="">Select City</option>
                                    <option value="Surat">Surat</option>
                                    <option value="Ahmedabad">Ahmedabad</option>
                                    <option value="Vadodara">Vadodara</option>
                                </select>
                            </div>

                            <div className="col-12">
                                <button className="btn btn-primary">Submit</button>
                            </div>
                        </form>
                    </>
                }

                <br />
                <button onClick={handleClear} className="btn btn-dark">
                    Clear All
                </button>

                <hr />

                {/* MAIN TABLE */}
                <h3>Records</h3>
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
                        {data.map((d) => (
                            <tr key={d.id}>
                                <td>{d.name}</td>
                                <td>{d.email}</td>
                                <td>{d.address}</td>
                                <td>{d.city}</td>
                                <td>
                                    <button className="btn btn-primary me-2" onClick={() => handleEdit(d.id)}>Edit</button>

                                    <button className="btn btn-danger" onClick={() => handleDelete(d.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <hr />

                {/* RECENTLY DELETED */}
                <h3>Recently Deleted</h3>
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
                        {deletedData.map((d) => (
                            <tr key={d.id}>
                                <td>{d.name}</td>
                                <td>{d.email}</td>
                                <td>{d.address}</td>
                                <td>{d.city}</td>
                                <td>
                                    <button className="btn btn-success me-2" onClick={() => handleRestore(d.id)}>
                                        Restore
                                    </button>

                                    <button className="btn btn-warning" onClick={() => handleRestoreEdit(d.id)}>
                                        Restore & Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </Container>
        </>
    );
};

export default Crud;