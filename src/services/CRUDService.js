import bcrypt from 'bcryptjs'; //import thu viện bcrypt
import db from '../models/index'; //import database

//const { where } = require('sequelize');//ES5 module

const salt = bcrypt.genSaltSync(10); // thuật toán hash password

let createNewUser = (data) => { // hàm tạo user với tham số là data
  return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất động bộ
    try {
      let hashPasswordFromBcrypt = await hashUserPassword(data.password)
      await db.User.create({
        email: data.email,
        password: hashPasswordFromBcrypt,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        phoneNumber: data.phoneNumber,
        gender: data.gender === '1'? true : false,
        roleId: data.roleId
      })
      resolve('OK create a new user successfully');
      // console.log('data from service');
      //console.log(data); //log dữ liệu từ biến data
      //console.log(hashPasswordFromBcrypt);
    } catch (e) {
      reject(e)
    }
  })
}

//lây tất cả CRUD
let getAllUser = () => {
  return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất động bộ
    try {
      let users = await db.User.findAll({
        raw: true, //hiển dữ liệu gốc
      });
      resolve(users); //hàm trả về kết quả
    } catch (e) {
      reject(e)
    }
  })
}

//lây findOne CRUD
let getUserInfoById = (userId) => {
  return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất động bộ
    try {
      let user = await db.User.findOne({
        where: {id:userId}, //query điều kiện cho tham số
        raw:true
      });
      if(user){
        resolve(user); //hàm trả về kết quả
      }else{
        resolve([]); //hàm trả về kết quả rỗng
      }

    } catch (e) {
      reject(e)
    }
  })
}

//lây put CRUD
let updateUser = (data) =>{
  return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất động bộ
    try {
      let user = await db.User.findOne({
        where: { id: data.id } //query điều kiện cho tham số
      });
      if(user){
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;
        await user.save();
        //lây danh sách user
        let allusers = await db.User.findAll();
        resolve(allusers);
      }else{
        resolve(); //hàm trả về kết quả rỗng
      }

    } catch (e) {
      reject(e)
    }
  })
}

//hàm xóa user
let deleteUserById = (userId) => {
  return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất động bộ
    try {
      let user = await db.User.findOne({
        where: { id : userId }
      })
      if(user){
        user.destroy();
      }
      resolve(); //là return
    } catch (e) {
      reject(e);
    }
  })
}

module.exports = { //xuất hàm ra bên ngoài
  createNewUser:createNewUser,
  getAllUser: getAllUser,
  getUserInfoById:getUserInfoById,
  updateUser: updateUser,
  deleteUserById: deleteUserById
}

//hàm hash password
let hashUserPassword = (password) => {
  return new Promise(async (resolve, reject) => { //dùng Promise đảm bảo luôn trả kết quả, trong xử lý bất động bộ
    try {
      let hashPassword = await bcrypt.hashSync("B4c0\/\/", salt);
      resolve(hashPassword);
    } catch (e) {
      reject(e);
    }
  })
}
