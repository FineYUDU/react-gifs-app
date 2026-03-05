import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { CustomeHeader } from "./CustomeHeader";

describe('CustomeHeader',()=> {
    
    const title = 'title test';

    test('should render the title',() => {

        render(<CustomeHeader title={title} />);
        
        expect(screen.getByText(title)).toBeDefined();

    });
    
    test('should render the description when provided',() => {
        const description = 'description title';

        render(<CustomeHeader title={title} description={description}/>);

        expect(screen.getByText(description)).toBeDefined();
        expect(screen.getByRole('paragraph')).toBeDefined()<
        expect(screen.getByRole('paragraph').innerHTML).toBe(description);

    });
    
    
    test('should not render description when not provided',() => {
        const { container } = render(<CustomeHeader title={title} />)

        screen.debug();

        const divElement = container.querySelector('.content-center');

        const h1 = divElement?.querySelector('h1');

        expect(h1?.innerHTML).toBe(title);

        const p = divElement?.querySelector('paragraph');

        expect(p).toBeNull()

    });
});