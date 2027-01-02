/**
 * @vitest-environment jsdom
 */
import * as Blockly from "blockly";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { registerAllBlocks } from "../../src/blocks/definitions";

describe("transformation_laplacian block", () => {
  let workspace: Blockly.Workspace;

  beforeAll(() => {
    registerAllBlocks();
  });

  afterEach(() => {
    workspace?.dispose();
  });

  it("only offers OpenCV depths supported by the backend Laplacian operator", () => {
    workspace = new Blockly.Workspace();
    const block = workspace.newBlock("transformation_laplacian");
    const field = block.getField("ddepth");

    expect(field).toBeInstanceOf(Blockly.FieldDropdown);
    const values = (field as Blockly.FieldDropdown).getOptions().map((option) => option[1]);
    expect(values).toEqual(["-1", "0", "2", "3", "5", "6"]);
    expect(values).not.toContain("1");
    expect(values).not.toContain("4");
  });
});
