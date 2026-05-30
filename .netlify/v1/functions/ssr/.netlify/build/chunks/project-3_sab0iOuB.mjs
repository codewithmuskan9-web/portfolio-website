const id = "project-3";
const collection = "projects";
const data = {title:"Innovative Logo Design",client:"Brandify",work:"Branding",mainImage:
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
					,otherImages:[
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
					,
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
					],storyTitle:"Project Story",storyContent:"Creating a brand identity for Brandify was a thrilling experience. The goal was to design a logo that captures the essence of modern branding - bold, memorable, and versatile.",dayOneTitle:"Concept Development",dayOneContent:"The project started with extensive research into modern brand aesthetics. We developed a series of sketches that evolved into the final logo design, representing Brandify's commitment to excellence and innovation."};
const _internal = {
	type: 'data',
	filePath: "D:/work/projects/portfolio-website/src/content/projects/project-3.json",
	rawData: "",
};

export { _internal, collection, data, id };
