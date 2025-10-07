"use client";

import { useState, ChangeEvent } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TipCalculator() {
    const [billAmount, setBillAmount] = useState<number | null>(null);
    const [tipPercentage, setTipPercentage] = useState<number | null>(null);
    const [tipAmount, setTipAmount] = useState<number>(0);
    const [totalAmount, setTotalAmount] = useState<number>(0);

    const handleBillAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBillAmount(parseFloat(e.target.value));
    };

    const handleTipPercentageChange = (e: ChangeEvent<HTMLInputElement>) => {
        setTipPercentage(parseFloat(e.target.value));
    };

    const calculateTip = () => {
        if (billAmount !== null && tipPercentage !== null) {
            const tip = billAmount * (tipPercentage / 100);
            setTipAmount(tip);
            setTotalAmount(billAmount + tip);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-400 via-emerald-300 to-lime-200 p-6">
            <Card className="w-full max-w-md p-6 bg-white/80 backdrop-blure-xl shadow-2xl rounded-3xl border border-white/30">
                <CardHeader className="text-center space-y-1">
                    <CardTitle className="text-3xl font-bold text-gray-800">
                        Tip Calculator💰
                    </CardTitle>

                    <CardDescription className="text-gray-600">
                        Enter your bill and tip percentage below👇
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 mt-4">
                    <div className="grid gap-2">
                        <Label htmlFor="bill-amount" className="text-gray-700">
                            Bill Amount
                        </Label>

                        <Input 
                            id="bill-amount"
                            type="number"
                            placeholder="Enter bill amount..."
                            value={billAmount ?? ""}
                            onChange={handleBillAmountChange}
                            className="border-gray-300 focus:ring-2 focus:ring-teal-400"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="tip-percentage" className="text-gray-700">
                            Tip Percentage
                        </Label>

                        <Input 
                            id="tip-percentage"
                            type="number"
                            placeholder="Enter tip percentage..."
                            value={tipPercentage ?? ""}
                            onChange={handleTipPercentageChange}
                            className="border-gray-300 focus:ring-2 focus:ring-teal-400"
                        />
                    </div>

                    <Button onClick={calculateTip}
                        className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-full py-2 transition-all shadow-md">
                        Calculate Tip
                    </Button>
                </CardContent>

                <CardFooter className="grid gap-3 border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-gray-700">
                        <span>Tip Amount:</span>
                        <span className="font-bold text-teal-600">${tipAmount.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-gray-700">
                        <span>Total Amount:</span>
                        <span className="font-bold text-green-600">${totalAmount.toFixed(2)}</span>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}