frappe.provide("frappe.flow");

/** Whether Flow can chat on this site. The same for every user; check access to Flow separately. */
frappe.flow.is_enabled = function () {
	return Boolean(frappe.boot.flow_enabled);
};

/** Whether to offer Flow to this user: it can chat, or they can connect an AI service to set it up. */
frappe.flow.can_offer = function () {
	// <DFP Flow is off unless "ae_enable_flow" (see _load_app_hooks() in frappe/__init__.py): without it nothing adds Flow's panel to the page, so the sidebar and dock buttons would open nothing
	if (!frappe.boot.ae_enable_flow) return false;
	// DFP>
	return (
		frappe.model.can_read("Flow Session") &&
		(frappe.flow.is_enabled() ||
			(frappe.model.can_create("Flow Provider") && frappe.model.can_create("Flow Model")))
	);
};
