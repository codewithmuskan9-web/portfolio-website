const id = "project-4";
const collection = "projects";
const data = {title:"Conceptual Sculpture",client:"Virtual Gallery",work:"3D Modeling",mainImage:
						new Proxy({"src":"/_astro/project-4.BZTcOaC4.jpg","width":1920,"height":1280,"format":"jpg","fsPath":"D:/work/projects/portfolio-website/src/content/projects/images/project-4.jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "D:/work/projects/portfolio-website/src/content/projects/images/project-4.jpg";
							}
							
							return target[name];
						}
					})
					,otherImages:[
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
					,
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
					],storyTitle:"Project Story",storyContent:"This conceptual sculpture project brings together technology and art to create an immersive 3D experience. Each model captures a unique element of human emotion and physical form.",dayOneTitle:"From Idea to Form",dayOneContent:"The project was inspired by the human form and emotional expression. We aimed to create sculptures that could be experienced both visually and emotionally, combining digital techniques with traditional sculpting aesthetics."};
const _internal = {
	type: 'data',
	filePath: "D:/work/projects/portfolio-website/src/content/projects/project-4.json",
	rawData: "",
};

export { _internal, collection, data, id };
