import React, { FC } from "react";

interface TeamButtonProps extends React.HTMLAttributes<HTMLButtonElement> {}

const TeamButton: FC<TeamButtonProps> = ({ className, ...props }) => {
	return <button {...props}>MY Button</button>;
};

export default TeamButton;
