"use client";

import React, { useEffect, useRef, useState } from "react";
import Graph from "react-vis-network-graph";
import { renderToString } from "react-dom/server";
import { Instagram, Facebook, Twitter, Globe, User } from "lucide-react";
import { useTheme } from "next-themes";

interface NetworkMapProps {
  data: {
    nodes: any[];
    edges: any[];
  };
}

export function NetworkMap({ data }: NetworkMapProps) {
  const { theme } = useTheme();
  const [graphData, setGraphData] = useState(data);
  const [network, setNetwork] = useState<any>(null);

  // Helper to convert Lucide icon to Data URL
  const getIconDataUrl = (Icon: any, color: string) => {
    const svgString = renderToString(
      <Icon color={color} width={24} height={24} />
    );
    const svg = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    return URL.createObjectURL(svg);
  };

  useEffect(() => {
    // Process nodes to add images for social media
    const processedNodes = data.nodes.map((node) => {
      const label = node.label.toLowerCase();
      let image = node.image;
      let shape = node.shape || "dot";
      let color = node.color;

      // Detect social media and set icon
      if (label.includes("instagram")) {
        shape = "image";
        image = getIconDataUrl(Instagram, "#E1306C"); // Instagram Color
      } else if (label.includes("facebook")) {
        shape = "image";
        image = getIconDataUrl(Facebook, "#1877F2"); // Facebook Color
      } else if (label.includes("twitter") || label.includes("x.com")) {
        shape = "image";
        image = getIconDataUrl(Twitter, "#1DA1F2"); // Twitter Color
      } else if (label.includes("website") || label.includes("http")) {
        shape = "image";
        image = getIconDataUrl(Globe, "#808080");
      }

      // Default color for non-image nodes if not specified
      if (!color && shape === "dot") {
        color = {
          background: "#3b82f6", // Blue-500
          border: "#2563eb", // Blue-600
          highlight: {
            background: "#60a5fa",
            border: "#3b82f6",
          },
        };
      }

      return {
        ...node,
        shape,
        image,
        color,
        font: {
          color: theme === "dark" ? "#e5e7eb" : "#374151", // Gray-200 : Gray-700
          size: 12,
          face: "Inter",
        },
        borderWidth: 2,
        shadow: true,
      };
    });

    setGraphData({ ...data, nodes: processedNodes });
  }, [data, theme]);

  const options = {
    layout: {
      hierarchical: false,
      improvedLayout: true,
    },
    edges: {
      color: {
        color: theme === "dark" ? "#4b5563" : "#9ca3af", // Gray-600 : Gray-400
        highlight: "#60a5fa", // Blue-400
      },
      width: 1,
      smooth: {
        type: "continuous",
      },
      arrows: {
        to: {
          enabled: true,
          scaleFactor: 0.5,
        },
      },
    },
    nodes: {
      shape: "dot",
      size: 20,
      font: {
        size: 12,
        color: theme === "dark" ? "#fff" : "#000",
      },
      borderWidth: 2,
    },
    physics: {
      enabled: true,
      stabilization: {
        enabled: true,
        iterations: 1000,
        updateInterval: 100,
        onlyDynamicEdges: false,
        fit: true,
      },
      barnesHut: {
        gravitationalConstant: -8000,
        springConstant: 0.04,
        springLength: 95,
      },
    },
    interaction: {
      hover: true,
      tooltipDelay: 200,
      zoomView: true,
      dragView: true,
    },
    height: "600px",
  };

  return (
    <div className="w-full h-[600px] border rounded-lg bg-card overflow-hidden relative">
      <Graph
        key={theme} // Force re-render on theme change
        graph={graphData}
        options={options}
        events={{
          select: (event: any) => {
            const { nodes, edges } = event;
            console.log("Selected nodes:", nodes);
            console.log("Selected edges:", edges);
          },
        }}
        getNetwork={(network: any) => {
          setNetwork(network);
        }}
      />
      {/* Zoom Controls Overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 bg-card/80 backdrop-blur-sm p-2 rounded-lg border border-border shadow-sm z-10">
        <button
          className="p-1 hover:bg-accent rounded text-foreground"
          onClick={() => network?.moveTo({ scale: network.getScale() + 0.2 })}
          title="Zoom In"
        >
          +
        </button>
        <button
          className="p-1 hover:bg-accent rounded text-foreground"
          onClick={() => network?.moveTo({ scale: network.getScale() - 0.2 })}
          title="Zoom Out"
        >
          -
        </button>
        <button
          className="p-1 hover:bg-accent rounded text-foreground"
          onClick={() => network?.fit()}
          title="Fit to Screen"
        >
          ⟲
        </button>
      </div>
    </div>
  );
}
