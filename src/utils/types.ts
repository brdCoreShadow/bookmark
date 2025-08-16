export interface IChildProps {
    children:React.ReactNode
}

export interface IStyledProps {
    isChecked:boolean;
}

export interface IQuestionItem {
    id:number,
    question:string,
    answer:string,
}

export interface ILocation {
    location?:string;
}

export interface IToggle {
    isShare:boolean;
    openShare:()=>void;
    closeShare:()=>void;
}