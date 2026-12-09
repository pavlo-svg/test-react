function Section({children, css}) {
    console.log(css);
    return (
        <section>
            {children}
        </section>
    )
}



export default Section;