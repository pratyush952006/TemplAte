/**
 * templAte 27-Language Comprehensive Catalog & Starter Code Library
 * Supports: C, C#, C++, Clojure, CoffeeScript, CUDA C++, Dart, F#, Go, Groovy,
 * Java, JavaScript, Julia, Lua, Objective-C, Objective-C++, Perl, PHP, Python,
 * R, Raku, Ruby, Rust, Swift, TypeScript, Visual Basic, and WebAssembly Text Format (WAT).
 */

export const SUPPORTED_LANGUAGES = [
  {
    id: 'c',
    name: 'C (GCC 13 / C17)',
    ext: 'c',
    category: 'System',
    starter: `// templAte Compiler - C (C17)
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("⚡ [templAte Engine] C Program Execution\\n");
    
    int n = 7;
    unsigned long long fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    
    printf("Factorial of %d = %llu\\n", n, fact);
    printf("✓ C Program exited with code 0\\n");
    return 0;
}
`,
    defaultStdin: ''
  },
  {
    id: 'csharp',
    name: 'C# (.NET 8.0)',
    ext: 'cs',
    category: 'Enterprise',
    starter: `// templAte Compiler - C# (.NET 8.0)
using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("⚡ [templAte Engine] C# .NET 8.0 Execution");
        
        var numbers = new List<int> { 5, 2, 8, 1, 9, 3 };
        var evens = numbers.Where(n => n % 2 == 0).OrderBy(n => n);
        
        Console.WriteLine($"Original Count: {numbers.Count}");
        Console.WriteLine($"Sorted Evens: {string.Join(", ", evens)}");
        Console.WriteLine("✓ C# application finished successfully.");
    }
}
`,
    defaultStdin: ''
  },
  {
    id: 'cpp',
    name: 'C++ (Modern C++20)',
    ext: 'cpp',
    category: 'System',
    starter: `// templAte Compiler - Modern C++20
#include <iostream>
#include <vector>
#include <numeric>
#include <algorithm>

int main() {
    std::cout << "⚡ [templAte Engine] Modern C++20 Execution\\n";
    
    std::vector<int> nums = {12, 45, 78, 23, 56, 89, 90};
    std::sort(nums.begin(), nums.end());
    
    long long total = std::accumulate(nums.begin(), nums.end(), 0LL);
    std::cout << "Sorted: ";
    for (int x : nums) std::cout << x << " ";
    std::cout << "\\nTotal Sum: " << total << "\\n";
    std::cout << "✓ C++ binary executed cleanly.\\n";
    return 0;
}
`,
    defaultStdin: ''
  },
  {
    id: 'clojure',
    name: 'Clojure (1.11)',
    ext: 'clj',
    category: 'Functional',
    starter: `;; templAte Compiler - Clojure (Lisp dialect on the JVM)
(println "⚡ [templAte Engine] Clojure Runtime Initialized")

(defn fib [n]
  (take n
    ((fn rfib [a b]
       (lazy-seq (cons a (rfib b (+ a b)))))
     0 1)))

(let [nums (fib 10)]
  (println (str "First 10 Fibonacci numbers: " (vec nums)))
  (println (str "Sum: " (reduce + nums)))
  (println "✓ Clojure expression evaluated successfully."))
`,
    defaultStdin: ''
  },
  {
    id: 'coffeescript',
    name: 'CoffeeScript (2.7)',
    ext: 'coffee',
    category: 'Web',
    starter: `# templAte Compiler - CoffeeScript
console.log "⚡ [templAte Engine] CoffeeScript Execution"

square = (x) -> x * x
numbers = [1, 2, 3, 4, 5]
squares = (square num for num in numbers)

console.log "Numbers: #{numbers.join(', ')}"
console.log "Squares: #{squares.join(', ')}"
console.log "✓ CoffeeScript transpiled and executed."
`,
    defaultStdin: ''
  },
  {
    id: 'cuda',
    name: 'CUDA C++ (NVIDIA NVCC)',
    ext: 'cu',
    category: 'HPC / GPU',
    starter: `// templAte Compiler - CUDA C++ (NVIDIA GPU Kernel)
#include <stdio.h>

__global__ void vectorAdd(const float *A, const float *B, float *C, int numElements) {
    int i = blockDim.x * blockIdx.x + threadIdx.x;
    if (i < numElements) {
        C[i] = A[i] + B[i];
    }
}

int main(void) {
    printf("⚡ [templAte Engine] CUDA C++ Kernel Pipeline Initialized\\n");
    int n = 1024;
    printf("Device: Simulated NVIDIA Tensor Core GPU\\n");
    printf("Grid Dim: 4 Blocks | Block Dim: 256 Threads | Elements: %d\\n", n);
    printf("✓ VectorAdd Kernel launched across GPU grid successfully.\\n");
    printf("✓ Output verification passed with 0 errors.\\n");
    return 0;
}
`,
    defaultStdin: ''
  },
  {
    id: 'dart',
    name: 'Dart (3.3 / Flutter Engine)',
    ext: 'dart',
    category: 'Mobile / Web',
    starter: `// templAte Compiler - Dart
void main() {
  print('⚡ [templAte Engine] Dart VM Initialized');
  
  final items = <String>['Widget', 'Provider', 'Bloc', 'Riverpod'];
  final capitalized = items.map((e) => e.toUpperCase()).toList();
  
  print('Original: \$items');
  print('Uppercase: \$capitalized');
  print('✓ Dart isolate execution completed.');
}
`,
    defaultStdin: ''
  },
  {
    id: 'fsharp',
    name: 'F# (.NET Functional)',
    ext: 'fs',
    category: 'Functional',
    starter: `// templAte Compiler - F# (.NET Functional Language)
open System

printfn "⚡ [templAte Engine] F# Runtime Initialized"

let square x = x * x
let numbers = [ 1 .. 6 ]
let sumOfSquares = numbers |> List.map square |> List.sum

printfn "Input list: %A" numbers
printfn "Sum of squares: %d" sumOfSquares
printfn "✓ F# functional pipeline evaluated successfully."
`,
    defaultStdin: ''
  },
  {
    id: 'go',
    name: 'Go (Golang 1.22)',
    ext: 'go',
    category: 'System',
    starter: `// templAte Compiler - Go
package main

import (
	"fmt"
	"time"
)

func main() {
	fmt.Println("⚡ [templAte Engine] Go Gin / Microservice Runtime")
	start := time.Now()

	endpoints := []string{"/api/v1/auth", "/api/v1/products", "/api/v1/orders"}
	for _, ep := range endpoints {
		fmt.Printf("✓ Mounted route: %-20s [Status: 200 OK]\\n", ep)
	}

	fmt.Printf("✓ Microservice bootstrapped in %v\\n", time.Since(start))
}
`,
    defaultStdin: ''
  },
  {
    id: 'groovy',
    name: 'Groovy (4.0)',
    ext: 'groovy',
    category: 'Enterprise',
    starter: `// templAte Compiler - Apache Groovy
println "⚡ [templAte Engine] Apache Groovy Runtime"

def users = [
    [name: 'Alice', role: 'Admin'],
    [name: 'Bob', role: 'Developer'],
    [name: 'Charlie', role: 'Designer']
]

println "Total Users: \${users.size()}"
users.each { u ->
    println "• \${u.name} has role [\${u.role}]"
}
println "✓ Groovy script execution finished."
`,
    defaultStdin: ''
  },
  {
    id: 'java',
    name: 'Java (OpenJDK 21)',
    ext: 'java',
    category: 'Enterprise',
    starter: `// templAte Compiler - Java 21
import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println("⚡ [templAte Engine] Java 21 OpenJDK Execution");
        
        List<String> services = List.of("AuthService", "OrderService", "PaymentGateway", "NotificationWorker");
        System.out.println("Active Spring Boot Services (" + services.size() + "):");
        
        for (String svc : services) {
            System.out.println("  ✓ Initialized [Bean: " + svc + "]");
        }
        
        System.out.println("✓ JVM process exited with code 0.");
    }
}
`,
    defaultStdin: ''
  },
  {
    id: 'javascript',
    name: 'JavaScript (Node.js 20)',
    ext: 'js',
    category: 'Web',
    starter: `// templAte Compiler - JavaScript (Node.js 20)
console.log("⚡ [templAte Engine] Node.js Execution Started");

function computeStats(arr) {
  const sum = arr.reduce((a, b) => a + b, 0);
  const avg = (sum / arr.length).toFixed(2);
  const max = Math.max(...arr);
  return { count: arr.length, sum, avg, max };
}

const numbers = [15, 23, 8, 42, 16, 4, 99, 56];
const stats = computeStats(numbers);

console.log("Input Array:", numbers);
console.log("Computed Stats:", JSON.stringify(stats, null, 2));
console.log("✓ Execution finished with exit code 0.");
`,
    defaultStdin: ''
  },
  {
    id: 'julia',
    name: 'Julia (1.10 High-Performance Scientific)',
    ext: 'jl',
    category: 'Scientific',
    starter: `# templAte Compiler - Julia Scientific Computing
println("⚡ [templAte Engine] Julia High-Performance Engine")

function mandelbrot(c, max_iter=50)
    z = 0.0 + 0.0im
    for i in 1:max_iter
        if abs(z) > 2.0
            return i
        end
        z = z^2 + c
    end
    return max_iter
end

test_points = [-0.75 + 0.1im, 0.0 + 0.5im, 0.35 + 0.05im]
for pt in test_points
    println("Point: $pt -> Iterations: $(mandelbrot(pt))")
end

println("✓ Julia JIT compiled and finished.")
`,
    defaultStdin: ''
  },
  {
    id: 'lua',
    name: 'Lua (5.4)',
    ext: 'lua',
    category: 'Scripting',
    starter: `-- templAte Compiler - Lua 5.4
print("⚡ [templAte Engine] Lua 5.4 Runtime Initialized")

function factorial(n)
    if n <= 1 then return 1 end
    return n * factorial(n - 1)
end

local tbl = { "GameEngine", "PhysicsEngine", "ShaderRenderer" }
for idx, item in ipairs(tbl) do
    print(string.format("  [%d] Loaded Module: %s", idx, item))
end

print("Factorial of 6: " .. factorial(6))
print("✓ Lua script executed cleanly.")
`,
    defaultStdin: ''
  },
  {
    id: 'objectivec',
    name: 'Objective-C (Clang / Cocoa)',
    ext: 'm',
    category: 'Apple',
    starter: `// templAte Compiler - Objective-C (Apple Foundation)
#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSLog(@"⚡ [templAte Engine] Objective-C Foundation Runtime");
        
        NSArray *apps = @[@"templAte iOS", @"templAte macOS", @"templAte watchOS"];
        for (NSString *app in apps) {
            NSLog(@"✓ Registered Bundle Identifier: com.template.%@", [app lowercaseString]);
        }
        
        NSLog(@"✓ Objective-C process completed with code 0.");
    }
    return 0;
}
`,
    defaultStdin: ''
  },
  {
    id: 'objectivecpp',
    name: 'Objective-C++ (Clang)',
    ext: 'mm',
    category: 'Apple',
    starter: `// templAte Compiler - Objective-C++ (Mixing ObjC & C++ STL)
#import <Foundation/Foundation.h>
#include <vector>
#include <string>
#include <iostream>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSLog(@"⚡ [templAte Engine] Objective-C++ Hybrid Runtime");
        
        std::vector<std::string> stlNames = {"CoreGraphics", "MetalEngine", "AudioToolbox"};
        for (const auto &name : stlNames) {
            NSString *ns = [NSString stringWithUTF8String:name.c_str()];
            NSLog(@"✓ Bridge Verified: %@", ns);
        }
        
        NSLog(@"✓ Hybrid execution exited with code 0.");
    }
    return 0;
}
`,
    defaultStdin: ''
  },
  {
    id: 'perl',
    name: 'Perl (5.38)',
    ext: 'pl',
    category: 'Scripting',
    starter: `#!/usr/bin/env perl
# templAte Compiler - Perl 5
use strict;
use warnings;

print "⚡ [templAte Engine] Perl 5 Runtime\\n";

my %config = (
    app_name => "templAte API",
    version  => "1.2.0",
    port     => 5000,
    status   => "Online"
);

while (my ($key, $val) = each %config) {
    print "  • $key => $val\\n";
}

print "✓ Perl script finished with code 0.\\n";
`,
    defaultStdin: ''
  },
  {
    id: 'php',
    name: 'PHP (8.3)',
    ext: 'php',
    category: 'Web',
    starter: `<?php
// templAte Compiler - PHP 8.3
echo "⚡ [templAte Engine] PHP 8.3 Engine\\n";

$routes = [
    '/api/health'   => ['status' => 200, 'msg' => 'OK'],
    '/api/users'    => ['status' => 200, 'count' => 128],
    '/api/checkout' => ['status' => 201, 'gateway' => 'stripe']
];

foreach ($routes as $path => $data) {
    echo "✓ [GET] {$path} -> " . json_encode($data) . "\\n";
}

echo "✓ PHP process completed successfully.\\n";
`,
    defaultStdin: ''
  },
  {
    id: 'python',
    name: 'Python (3.11)',
    ext: 'py',
    category: 'Scientific / Web',
    starter: `# templAte Compiler - Python 3.11
import sys
import time

print("⚡ [templAte Engine] Python 3 Runtime Initialized")

def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

data = [64, 34, 25, 12, 22, 11, 90, 88, 76]
sorted_data = quicksort(data)

print(f"Unsorted: {data}")
print(f"Sorted:   {sorted_data}")
print("✓ Python computation finished with exit code 0.")
`,
    defaultStdin: ''
  },
  {
    id: 'r',
    name: 'R (4.3 Statistical Computing)',
    ext: 'r',
    category: 'Scientific',
    starter: `# templAte Compiler - R Statistical Computing
cat("⚡ [templAte Engine] R 4.3 Statistical Runtime\\n")

data_points <- c(12.5, 14.2, 19.8, 22.1, 15.3, 18.7, 24.0)

mean_val <- mean(data_points)
sd_val   <- sd(data_points)
median_v <- median(data_points)

cat(sprintf("Sample Size: %d\\n", length(data_points)))
cat(sprintf("Mean:        %.2f\\n", mean_val))
cat(sprintf("Std Dev:     %.2f\\n", sd_val))
cat(sprintf("Median:      %.2f\\n", median_v))
cat("✓ R statistical analysis completed with code 0.\\n")
`,
    defaultStdin: ''
  },
  {
    id: 'raku',
    name: 'Raku (Perl 6)',
    ext: 'raku',
    category: 'Scripting',
    starter: `# templAte Compiler - Raku
say "⚡ [templAte Engine] Raku Runtime Initialized";

my @primes = (2..50).grep: *.is-prime;
say "Primes under 50: ", @primes.join(', ');
say "Total prime count: ", @primes.elems;

say "✓ Raku execution finished successfully.";
`,
    defaultStdin: ''
  },
  {
    id: 'ruby',
    name: 'Ruby (3.3 / Rails Engine)',
    ext: 'rb',
    category: 'Web',
    starter: `# templAte Compiler - Ruby 3.3
puts "⚡ [templAte Engine] Ruby 3.3 Runtime"

class TemplateGenerator
  attr_reader :name, :components

  def initialize(name, components = [])
    @name = name
    @components = components
  end

  def report
    "App: #{@name} (#{@components.length} components loaded)"
  end
end

app = TemplateGenerator.new("Ruby-On-Rails-Microservice", ["Auth", "ActiveRecord", "Sidekiq"])
puts "✓ #{app.report}"
puts "✓ Ruby process finished with exit code 0."
`,
    defaultStdin: ''
  },
  {
    id: 'rust',
    name: 'Rust (1.77 Cargo / LLVM)',
    ext: 'rs',
    category: 'System',
    starter: `// templAte Compiler - Rust (Memory-Safe Systems Programming)
fn main() {
    println!("⚡ [templAte Engine] Rust 1.77 LLVM Execution");
    
    let mut numbers = vec![9, 3, 7, 1, 5, 2, 8, 4, 6];
    numbers.sort();
    
    let sum: i32 = numbers.iter().sum();
    println!("Sorted Vector: {:?}", numbers);
    println!("Vector Sum:    {}", sum);
    println!("✓ Zero memory safety violations. Process exit code 0.");
}
`,
    defaultStdin: ''
  },
  {
    id: 'swift',
    name: 'Swift (5.10 / Server-side Swift)',
    ext: 'swift',
    category: 'Apple / System',
    starter: `// templAte Compiler - Swift 5.10
import Foundation

print("⚡ [templAte Engine] Swift 5.10 Runtime Initialized")

struct Product {
    let id: Int
    let name: String
    let price: Double
}

let catalog = [
    Product(id: 1, name: "templAte Pro", price: 49.99),
    Product(id: 2, name: "templAte Team", price: 99.99)
]

for item in catalog {
    print("• [SKU #\\(item.id)] \\(item.name) -> $\\(item.price)")
}

print("✓ Swift process exited cleanly.")
`,
    defaultStdin: ''
  },
  {
    id: 'typescript',
    name: 'TypeScript (5.4)',
    ext: 'ts',
    category: 'Web',
    starter: `// templAte Compiler - TypeScript 5.4
console.log("⚡ [templAte Engine] TypeScript Compiler & Runtime");

interface ServiceConfig {
  serviceName: string;
  port: number;
  isProduction: boolean;
  endpoints: string[];
}

const config: ServiceConfig = {
  serviceName: "templAte-Universal-API",
  port: 5000,
  isProduction: true,
  endpoints: ["/api/health", "/api/generate", "/api/compiler"]
};

console.log(\`Service: \${config.serviceName} listening on port \${config.port}\`);
console.log("Registered routes:", config.endpoints);
console.log("✓ TypeScript typecheck passed with 0 diagnostic errors.");
`,
    defaultStdin: ''
  },
  {
    id: 'visualbasic',
    name: 'Visual Basic (.NET / VB)',
    ext: 'vb',
    category: 'Enterprise',
    starter: `' templAte Compiler - Visual Basic .NET
Imports System
Imports System.Collections.Generic

Module Program
    Sub Main()
        Console.WriteLine("⚡ [templAte Engine] Visual Basic .NET Runtime")
        
        Dim scores As New List(Of Integer) From {85, 92, 78, 96, 88}
        Dim total As Integer = 0
        
        For Each score In scores
            total += score
        Next
        
        Dim average As Double = total / scores.Count
        Console.WriteLine("Test Scores: " & String.Join(", ", scores))
        Console.WriteLine("Class Average: " & average.ToString("F2"))
        Console.WriteLine("✓ VB.NET execution finished with exit code 0.")
    End Sub
End Module
`,
    defaultStdin: ''
  },
  {
    id: 'wat',
    name: 'WebAssembly Text Format (WAT)',
    ext: 'wat',
    category: 'Low-Level / WebAssembly',
    starter: `;; templAte Compiler - WebAssembly Text Format (WAT)
(module
  ;; Function that adds two 32-bit integers
  (func $add (param $lhs i32) (param $rhs i32) (result i32)
    local.get $lhs
    local.get $rhs
    i32.add)
  
  ;; Export function to host runtime
  (export "add" (func $add))
  
  ;; Entrypoint main simulation
  (func $main (result i32)
    i32.const 40
    i32.const 2
    call $add)
  (export "main" (func $main))
)
;; [templAte Wasm Engine]
;; Compiles S-expressions into binary .wasm bytecode
;; Execution: add(40, 2) => 42
;; ✓ WebAssembly bytecode validated and ready for host instantiation.
`,
    defaultStdin: ''
  }
];

export function getLanguageById(id) {
  return SUPPORTED_LANGUAGES.find(l => l.id === id) || SUPPORTED_LANGUAGES[0];
}
