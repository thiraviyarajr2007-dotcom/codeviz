import { LessonVisualSpec } from '../data/curriculumTypes';
import { fmtPairs, SimTraceStep, toVisualSpec } from './traceSpec';

export interface AvlNodeData {
  key: number;
  height: number;
  balance: number;
  left: number | null; // child keys, null when absent
  right: number | null;
}

export interface AvlSimStep extends SimTraceStep {
  /** In-order list of nodes with heights/balance for the current tree. */
  nodes: AvlNodeData[];
  /** Nested parenthesized serialization, e.g. "(20 (10 · ·) (30 · ·))". */
  tree: string;
  inserted: number[];
  rotations: number;
  focusKey: number | null;
  lastRotation: 'LL' | 'RR' | 'LR' | 'RL' | null;
  phase: 'descend' | 'insert' | 'rebalance' | 'rotate' | 'done';
}

interface AvlNode {
  key: number;
  height: number;
  left: AvlNode | null;
  right: AvlNode | null;
}

const height = (n: AvlNode | null): number => (n ? n.height : 0);
const balance = (n: AvlNode | null): number => (n ? height(n.left) - height(n.right) : 0);

function update(n: AvlNode): void {
  n.height = 1 + Math.max(height(n.left), height(n.right));
}

function rotateLeft(y: AvlNode): AvlNode {
  const x = y.right!;
  y.right = x.left;
  x.left = y;
  update(y);
  update(x);
  return x;
}

function rotateRight(x: AvlNode): AvlNode {
  const y = x.left!;
  x.left = y.right;
  y.right = x;
  update(x);
  update(y);
  return y;
}

/** Nested serialization for display: (key left right), '·' for empty child. */
function serialize(n: AvlNode | null): string {
  if (!n) return '·';
  return `(${n.key} ${serialize(n.left)} ${serialize(n.right)})`;
}

function inseam(n: AvlNode | null, out: AvlNodeData[] = []): AvlNodeData[] {
  if (!n) return out;
  inseam(n.left, out);
  out.push({ key: n.key, height: n.height, balance: balance(n), left: n.left?.key ?? null, right: n.right?.key ?? null });
  inseam(n.right, out);
  return out;
}

/**
 * AVL insertion trace. Inserts each value with plain BST descent, then walks
 * back up the recursion stack updating heights and rebalancing on |bf| > 1.
 * Rotation naming follows the standard convention:
 *   LL/RR  -> single rotation;  LR/RL -> double rotation.
 *
 * Recursion links each subtree root into its parent BEFORE snapshots are taken,
 * so every emitted tree serialization reflects the true current structure.
 */
export function buildAvlSteps(values: number[]): AvlSimStep[] {
  const steps: AvlSimStep[] = [];
  const inserted: number[] = [];
  let rotations = 0;
  let root: AvlNode | null = null;

  const snapshot = (
    label: string,
    line: number,
    note: string,
    phase: AvlSimStep['phase'],
    focusKey: number | null,
    rotation: AvlSimStep['lastRotation'] = null
  ): void => {
    steps.push({
      label,
      line,
      note,
      phase,
      focusKey,
      lastRotation: rotation,
      nodes: inseam(root),
      tree: serialize(root),
      inserted: [...inserted],
      rotations,
      state: {
        Tree: serialize(root),
        Heights: fmtPairs(inseam(root).map((n) => [String(n.key), `h=${n.height}`])),
        Balance: fmtPairs(inseam(root).map((n) => [String(n.key), n.balance > 0 ? `+${n.balance}` : String(n.balance)])),
        Inserted: `[${inserted.join(', ')}]`,
        Rotations: String(rotations),
        Focus: focusKey !== null ? String(focusKey) : '—',
      },
    });
  };

  type Dir = 'left' | 'right' | null;
  const link = (parent: AvlNode | null, dir: Dir, child: AvlNode): void => {
    if (dir === 'left' && parent) parent.left = child;
    else if (dir === 'right' && parent) parent.right = child;
    else root = child;
  };

  const insertRec = (node: AvlNode | null, parent: AvlNode | null, dir: Dir, v: number): AvlNode => {
    if (!node) {
      const leaf: AvlNode = { key: v, height: 1, left: null, right: null };
      link(parent, dir, leaf);
      inserted.push(v);
      snapshot(`Insert ${v}: new leaf`, 4,
        `${v} becomes a leaf (height 1). Now ancestors are checked bottom-up for balance.`,
        'insert', v);
      return leaf;
    }
    if (v === node.key) {
      snapshot(`Insert ${v}: duplicate`, 4,
        `${v} already exists in the tree. BST sets ignore duplicates; nothing changes.`,
        'insert', v);
      return node;
    }
    if (v < node.key) {
      insertRec(node.left, node, 'left', v);
    } else {
      insertRec(node.right, node, 'right', v);
    }

    update(node);
    const bf = balance(node);
    snapshot(`Check ${node.key}: bf = ${bf > 0 ? '+' : ''}${bf}`, 6,
      `After inserting ${v}, node ${node.key} has height ${node.height} and balance factor ${bf > 0 ? '+' : ''}${bf} (left height - right height).${Math.abs(bf) <= 1 ? ' Within [-1, 1]: no rotation needed.' : ' Imbalance detected!'}`,
      'rebalance', node.key);

    if (bf > 1) {
      const childBf = balance(node.left);
      const caseName: 'LL' | 'LR' = childBf < 0 ? 'LR' : 'LL';
      rotations++;
      if (caseName === 'LR') {
        snapshot(`LR case at ${node.key}`, 8,
          `Node ${node.key} is left-heavy (bf=+2) but its left child has bf=${childBf} < 0: left-right case. First a left rotation on the left child, then a right rotation here.`,
          'rotate', node.key, 'LR');
        node.left = rotateLeft(node.left!);
        snapshot(`Left rotation on child of ${node.key}`, 9,
          `Left-rotated the left child subtree. Now performing the right rotation at ${node.key} to restore balance.`,
          'rotate', node.key);
      } else {
        snapshot(`LL case at ${node.key}`, 8,
          `Node ${node.key} is left-heavy (bf=+2) and its left child has bf=${childBf} >= 0: left-left case. A single right rotation restores balance.`,
          'rotate', node.key, 'LL');
      }
      const newRoot = rotateRight(node);
      link(parent, dir, newRoot);
      snapshot(`${caseName} rotation done at ${node.key}`, 10,
        `Right rotation completed. ${newRoot.key} is now the root of this subtree with balance ${balance(newRoot) > 0 ? '+' : ''}${balance(newRoot)}.`,
        'rotate', newRoot.key, caseName);
      return newRoot;
    }
    if (bf < -1) {
      const childBf = balance(node.right);
      const caseName: 'RR' | 'RL' = childBf > 0 ? 'RL' : 'RR';
      rotations++;
      if (caseName === 'RL') {
        snapshot(`RL case at ${node.key}`, 8,
          `Node ${node.key} is right-heavy (bf=${bf}) but its right child has bf=${childBf} > 0: right-left case. First a right rotation on the right child, then a left rotation here.`,
          'rotate', node.key, 'RL');
        node.right = rotateRight(node.right!);
        snapshot(`Right rotation on child of ${node.key}`, 9,
          `Right-rotated the right child subtree. Now performing the left rotation at ${node.key} to restore balance.`,
          'rotate', node.key);
      } else {
        snapshot(`RR case at ${node.key}`, 8,
          `Node ${node.key} is right-heavy (bf=${bf}) and its right child has bf=${childBf} <= 0: right-right case. A single left rotation restores balance.`,
          'rotate', node.key, 'RR');
      }
      const newRoot = rotateLeft(node);
      link(parent, dir, newRoot);
      snapshot(`${caseName} rotation done at ${node.key}`, 10,
        `Left rotation completed. ${newRoot.key} is now the root of this subtree with balance ${balance(newRoot) > 0 ? '+' : ''}${balance(newRoot)}.`,
        'rotate', newRoot.key, caseName);
      return newRoot;
    }
    return node;
  };

  snapshot('Empty tree', 1,
    'AVL tree starts empty. Every insert keeps |balance factor| <= 1 via rotations when needed.',
    'done', null);

  for (const v of values) {
    const pathKeys: number[] = [];
    {
      let cur = root;
      while (cur && cur.key !== v) {
        pathKeys.push(cur.key);
        cur = v < cur.key ? cur.left : cur.right;
      }
    }
    snapshot(`Insert ${v}: descend ${pathKeys.length ? pathKeys.join(' -> ') + ' -> ' : ''}${v}`, 3,
      `BST descent for ${v}${pathKeys.length ? ` through ${pathKeys.join(', ')}` : ' (empty tree)'}. Duplicates are ignored.`,
      'descend', null);
    root = insertRec(root, null, null, v);
  }

  snapshot('Done', 11,
    `Inserted ${values.length} value(s): [${values.join(', ')}]. Final tree height ${root ? root.height : 0}, ${rotations} rotation(s) performed. In-order traversal always yields sorted order.`,
    'done', null);

  return steps;
}

export function buildAvlSpec(values: number[]): LessonVisualSpec {
  return toVisualSpec(
    'AVL Tree Insert & Rotations',
    `Computed trace of AVL insertion for [${values.join(', ')}]. Balance factors are recomputed bottom-up after every insert; LL/RR use one rotation, LR/RL use two.`,
    buildAvlSteps(values)
  );
}
