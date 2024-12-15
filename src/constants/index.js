import {
	blackImg,
	blueImg,
	highlightFirstVideo,
	highlightFourthVideo,
	highlightSecondVideo,
	highlightThirdVideo,
	whiteImg,
	yellowImg,
} from "../utils";
  
  export const navLists = ["Store", "Mac", "iPhone", "Support"];
  import { sliderImage1, sliderImage2, sliderImage3, sliderImage4 } from "../utils";
  export const images = [sliderImage1, sliderImage2, sliderImage3, sliderImage4];

  
  // src/constants/index.js
export const hightlightsSlides = [
	{
	  id: 1,
	  textLists: [
		"Enter A17 Pro.",
		"Game-changing chip.",
		"Groundbreaking performance.",
	  ],
	  video: highlightFirstVideo,
	  videoDuration: 4,
	},
	{
	  id: 2,
	  textLists: ["Titanium.", "So strong. So light. So Pro."],
	  video: highlightSecondVideo,
	  videoDuration: 5,
	},
	{
	  id: 3,
	  textLists: [
		"iPhone 15 Pro Max has the",
		"longest optical zoom in",
		"iPhone ever. Far out.",
	  ],
	  video: highlightThirdVideo,
	  videoDuration: 2,
	},
	{
	  id: 4,
	  textLists: ["All-new Action button.", "What will yours do?."],
	  video: highlightFourthVideo,
	  videoDuration: 3.63,
	},
  ];
  
  
  export const models = [
	{
	  id: 1,
	  title: "iPhone 16 Pro Max in  Titanium Gray",
	  color: ["#8F8A81", "#d3d1cd", "#6f6c64"],
	  img: yellowImg,
	},
	{
	  id: 2,
	  title: "iPhone 16 Pro in Titanium Black",
	  color: ["#181919", "#181919", "#21242e"],
	  img: blackImg,
	},
	{
	  id: 3,
	  title: "iPhone 15 Pro in  Titanium Gold",
	  color: ["#C9C8C2", "#B59B6E", "#C9C8C2"],
	  img: whiteImg,
	},
	{
		id: 4,
		title: "iPhone 16 Pro max in  Titanium White",
		color: ["#C9C8C2", "#ffffff", "#C9C8C2"],
		img: whiteImg,
	  },
	{
	  id: 5,
	  title: "iPhone 15 Pro in  Titanium Blue",
	  color: ["#454749", "#959086", "#181819"],
	  img: blueImg,
	},
  ];
  export const sizes = [
	{ label: '6.1"', value: "small" },
	{ label: '6.7"', value: "large" },
  ];
  
  export const footerLinks = [
	"Privacy Policy",
	"Terms of Use",
	"Sales Policy",
	"Legal",
	"Site Map",
  ];
  