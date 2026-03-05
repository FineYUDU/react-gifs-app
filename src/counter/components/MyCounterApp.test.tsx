import { screen, render, fireEvent } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { MyCounterApp } from "./MyCounterApp";

describe('MyCounterApp', () => {
    test('should render the component', () => {
        render(<MyCounterApp/>)
        
        expect(screen.getByRole('heading', { level:1} ).innerHTML).toContain(`counter: 10`)
        
        expect(screen.getByRole('button', {name: '+1'})).toBeDefined();
        expect(screen.getByRole('button', {name: '-1'})).toBeDefined();
        expect(screen.getByRole('button', {name: 'Reset'})).toBeDefined();
        
    });
    
    test('should increment the counter', () => {
        render(<MyCounterApp/>)
        
        const labelh1 = screen.getByRole('heading', { level: 1 });
        const btn = screen.getByRole('button', { name: '+1' });

        fireEvent.click(btn);

        expect(labelh1.innerHTML).toContain('counter: 11');

    });

});