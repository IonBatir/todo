import React from "react";
import PropTypes from "prop-types";
import Tab from "@mui/material/Tab";

const Link = ({ active, children, onClick, ...rest }) => (
  <Tab disabled={active} onClick={onClick} label={children} {...rest} />
);

Link.propTypes = {
  active: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired
};

export default Link;
