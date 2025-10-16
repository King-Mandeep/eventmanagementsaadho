import Event from "../models/event.js";

export const showEvents=async(req,res)=>{
    try{
  const currentDate = new Date();

    // find all events where date is >= now
    const events = await Event.find({ date: { $gte: currentDate } })
      .populate("organizer", "name email") // show organizer details
      .sort({ date: 1 }); // sort by upcoming first

    res.status(200).json({
      message: "Upcoming events fetched successfully",
      count: events.length,
      events,
    });
    }
    catch(err){
       res.status(500).json({ message: err.message });
    }
}