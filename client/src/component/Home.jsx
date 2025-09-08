import React, { useState, useEffect } from 'react'
import { bookBaseUrl } from '../../axiosInstance';
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

const Home = () => {


    const [bookForm, setBookForm] = useState({
        BookName: "",
        BookTitle: "",
        Author: "",
        SellingPrice: "",
        PublishDate: "",
    });


    const [bookList, setBookList] = useState([])
    const getAllBookList = async () => {
        try {
            const { data } = await bookBaseUrl.get("booklists");
            setBookList(data?.BookList)
            console.log("booklist", data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getAllBookList();
    }, []);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setBookForm((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    console.log(bookForm);


    const handleSubmit = async () => {
        try {

            if (!bookForm?.BookName || !bookForm?.BookTitle || !bookForm?.Author || !bookForm?.SellingPrice || !bookForm?.PublishDate) {
                alert("All fields are required !");
            }

            const { data } = await bookBaseUrl.post("/addbook", bookForm)
            if (data?.Success) {
                alert(data?.Message);
                setBookForm({
                    BookName: "",
                    BookTitle: "",
                    Author: "",
                    SellingPrice: "",
                    PublishDate: "",
                })
                getAllBookList();
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    
    const handleDelete = async(id)=>{
        try {
            const {data} = await bookBaseUrl.post("deletebook", {Id:id})
            if(data?.Success){
                alert(data?.Message);
                getAllBookList();
            }
        } catch (error) {
            console.log(error)
        }
    }



    return (
        <div className='w-full min-h-[calc(100vh-60px)] px-5 mt-10'>
            <div className='w-full grid grid-cols-5 gap-5'>
                <div className='flex flex-col gap-2 '>
                    <label htmlFor="" className='text-xl'>Book Name</label>
                    <input type="text" placeholder='Book Name' className='w-full border border-gray-300 rounded-sm outline-1 outline-gray-500 h-10 pl-1'
                        name="BookName"
                        value={bookForm.BookName}
                        onChange={handleFormChange}
                    />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="" className='text-xl'>Book Title</label>
                    <input type="text" placeholder='Book Title' className='w-full border border-gray-300 rounded-sm outline-1 outline-gray-500 h-10 pl-1'
                        name="BookTitle"
                        value={bookForm.BookTitle}
                        onChange={handleFormChange} />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="" className='text-xl'>Author</label>
                    <input type="text" placeholder='Author' className='w-full border border-gray-300 rounded-sm outline-1 outline-gray-500 h-10 pl-1'
                        name="Author"
                        value={bookForm.Author}
                        onChange={handleFormChange} />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="" className='text-xl'>Selling Price</label>
                    <input type="text" placeholder='Selling Price' className='w-full border border-gray-300 rounded-sm outline-1 outline-gray-500 h-10 pl-1'
                        name="SellingPrice"
                        value={bookForm.SellingPrice}
                        onChange={handleFormChange} />
                </div>

                <div className='flex flex-col gap-2'>
                    <label htmlFor="" className='text-xl'>Publish Date</label>
                    <input type="date" placeholder='Publish Date' className='w-full border border-gray-300 rounded-sm outline-1 outline-gray-500 h-10 pl-1'
                        name="PublishDate"
                        value={bookForm.PublishDate}
                        onChange={handleFormChange} />
                </div>

            </div>

            <div className='w-full flex justify-end mt-8'>
                <div>
                    <button className='bg-gray-700 text-white border rounded-sm h-9 w-28 text-xl cursor-pointer hover:bg-blue-500
  hover:shadow-lg ' onClick={handleSubmit}>SUBMIT</button>
                </div>
            </div>

            <div className='w-full mt-15'>
                <div className='w-full'>
                    <table className='w-full bg-white divide-y divide-x divide-gray-200 divide-x '>
                        <thead className='bg-gray-50'>
                            <tr>
                                <th className='tracking wider px-6 py-3 text-left text-sx  text-gray-500 uppercase'>Book Name</th>
                                <th className='tracking wider px-6 py-3 text-left text-sx  text-gray-500 uppercase'>Book Title</th>
                                <th className='tracking wider px-6 py-3 text-left text-sx  text-gray-500 uppercase'>Author</th>
                                <th className='tracking wider px-6 py-3 text-left text-sx  text-gray-500 uppercase'>Selling Price</th>
                                <th className='tracking wider px-6 py-3 text-left text-sx  text-gray-500 uppercase'>Publish Date</th>
                                <th className='tracking wider px-6 py-3 text-left text-sx  text-gray-500 uppercase'>Action</th>

                            </tr>
                        </thead>

                        <tbody className='bg-white-200 divide-y divide-gray-200'>
                            {
                                bookList?.map((book,index) => {
                                    return (
                                        <tr className='hover:bg-gray-200' key={index}>
                                            <td className=' px-6 py-3 text-left whitespace-nowrap font-medium'>{book?.BookName}</td>
                                            <td className=' px-6 py-3 text-left whitespace-nowrap font-medium'>{book?.BookTitle}</td>
                                            <td className=' px-6 py-3 text-left whitespace-nowrap font-medium'>{book?.Author}</td>
                                            <td className=' px-6 py-3 text-left whitespace-nowrap font-medium'>{book?.SellingPrice}</td>
                                            <td className=' px-6 py-3 text-left whitespace-nowrap font-medium'>{book?.PublishDate}</td>
                                            <td className=' px-6 py-3 text-left whitespace-nowrap font-medium'>
                                                <div className='w-30 flex justify-center gap-2 pr-13'>
                                                    <div className='h-10 w-10 flex justify-center items-center bg-red-400 cursor-pointer' onClick={()=>handleDelete(book._id)}>
                                                        <span><MdDelete/></span>
                                    
                                                    </div>
                                                    <div className='h-10 w-10 flex justify-center items-center bg-green-300 cursor-pointer'>
                                                        <span><FaPen/></span>
                                    
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Home