const id = "project-2";
const collection = "projects";
const data = {title:"Abstract Art Composition",client:"Art Expo 2023",work:"2D Digital Art",mainImage:
						new Proxy({"src":"/_astro/project-2.KgPDL17s.jpg","width":1920,"height":1280,"format":"jpg","fsPath":"D:/work/projects/portfolio-website/src/content/projects/images/project-2.jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "D:/work/projects/portfolio-website/src/content/projects/images/project-2.jpg";
							}
							
							return target[name];
						}
					})
					,otherImages:[
						new Proxy({"src":"/_astro/project-1.BP2cUBQn.jpg","width":1920,"height":1280,"format":"jpg","fsPath":"D:/work/projects/portfolio-website/src/content/projects/images/project-1.jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "D:/work/projects/portfolio-website/src/content/projects/images/project-1.jpg";
							}
							
							return target[name];
						}
					})
					,
						new Proxy({"src":"/_astro/project-3.QM6zHsa8.jpg","width":1920,"height":1280,"format":"jpg","fsPath":"D:/work/projects/portfolio-website/src/content/projects/images/project-3.jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "D:/work/projects/portfolio-website/src/content/projects/images/project-3.jpg";
							}
							
							return target[name];
						}
					})
					],storyTitle:"Project Story",storyContent:"This project explores the realms of abstract art, pushing the boundaries of color, form, and composition. Each piece tells a unique story, capturing emotions and concepts beyond the physical form.",dayOneTitle:"Inception of Abstract Ideas",dayOneContent:"The journey began with an idea to express thoughts through non-figurative shapes and vibrant color palettes. We experimented with digital techniques to bring to life abstract forms that resonate with viewers on an emotional level."};
const _internal = {
	type: 'data',
	filePath: "D:/work/projects/portfolio-website/src/content/projects/project-2.json",
	rawData: "",
};

export { _internal, collection, data, id };
