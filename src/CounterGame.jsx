import { useReducer, useRef, useCallback, useEffect, useState } from "react";
import {
    Button,
    Container,
    Box,
    Typography,
    TextField,
    Stack,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";

const initialState = { count: 0, history: [] };

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return {
                count: state.count + action.value,
                history: [...state.history, `+${action.value} (Nuevo valor: ${state.count + action.value})`],
            };
        case "decrement":
            return {
                count: state.count - 1,
                history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`],
            };
        case "reset":
            return initialState;
        case "undo":
            if (state.history.length === 0) return state;
            const lastAction = state.history[state.history.length - 1];
            let newCount = state.count;

            if (lastAction.startsWith("+")) {
                const val = parseInt(lastAction.match(/\+(\d+)/)[1]);
                newCount -= val;
            } else if (lastAction.startsWith("-")) {
                newCount += 1;
            }

            return {
                count: newCount,
                history: state.history.slice(0, -1),
            };
        default:
            return state;
    }
}

function CounterGame() {
    const [state, dispatch] = useReducer(reducer, initialState, (init) => {
        const saved = localStorage.getItem("counterGame");
        return saved ? JSON.parse(saved) : init;
    });

    const incrementBtnRef = useRef(null);
    const [customValue, setCustomValue] = useState(1);

    useEffect(() => {
        incrementBtnRef.current.focus();
    }, []);

    useEffect(() => {
        localStorage.setItem("counterGame", JSON.stringify(state));
    }, [state]);

    const handleIncrement = useCallback(() => {
        dispatch({ type: "increment", value: customValue });
    }, [customValue]);

    const handleDecrement = useCallback(() => {
        dispatch({ type: "decrement" });
    }, []);

    const handleReset = useCallback(() => {
        dispatch({ type: "reset" });
    }, []);

    const handleUndo = useCallback(() => {
        dispatch({ type: "undo" });
    }, []);

    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Box textAlign="center" mb={3}>
                <Typography variant="h4" gutterBottom>
                    Juego del Contador 🎮
                </Typography>
                <Typography variant="h5">Contador: {state.count}</Typography>
            </Box>

            <Stack direction="row" spacing={2} justifyContent="center" mb={3}>
                <TextField
                    type="number"
                    label="Incremento"
                    variant="outlined"
                    size="small"
                    value={customValue}
                    onChange={(e) => setCustomValue(Number(e.target.value))}
                />
                <Button
                    ref={incrementBtnRef}
                    variant="contained"
                    color="primary"
                    onClick={handleIncrement}
                >
                    +{customValue}
                </Button>
                <Button variant="contained" color="secondary" onClick={handleDecrement}>
                    -1
                </Button>
                <Button variant="outlined" color="error" onClick={handleReset}>
                    Reset
                </Button>
                <Button variant="outlined" onClick={handleUndo}>
                    Deshacer
                </Button>
            </Stack>

            <Typography variant="h6">Historial de cambios:</Typography>
            <List>
                {state.history.map((entry, index) => (
                    <ListItem key={index}>
                        <ListItemText primary={entry} />
                    </ListItem>
                ))}
            </List>
        </Container>
    );
}

export default CounterGame;
