const name=require();

//business logic
const addname=async (req, res) => {
try{

}catch (error) {
    console.error(error.message);
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};
module.exports = {};