const Lead = require("../models/Lead");

exports.getLeads = async (req, res) => {
    try {
        const leads = await Lead.find({ user: req.user });

        res.status(200).json({
            success: true,
            message: "Leads fetched successfully",
            data: leads,
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to fetch leads",
        });
    }
};

exports.createLead = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required",
            });
        }

        const lead = await Lead.create({
            ...req.body,
            user: req.user,
        });

        res.status(201).json({
            success: true,
            message: "Lead created successfully",
            data: lead,
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to create lead",
        });
    }
};

exports.updateLead = async (req, res) => {
    try {
        const lead = await Lead.findOneAndUpdate(
            { _id: req.params.id, user: req.user },
            req.body,
            { new: true }
        );

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Lead updated successfully",
            data: lead,
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to update lead",
        });
    }
};

exports.deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findOneAndDelete({
            _id: req.params.id,
            user: req.user,
        });

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Lead deleted successfully",
        });
    } catch {
        res.status(500).json({
            success: false,
            message: "Failed to delete lead",
        });
    }
};
