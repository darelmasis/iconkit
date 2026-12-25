import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TerminalIconLight as TerminalIconLightClassic, TerminalIconRegular as TerminalIconRegularClassic, TerminalIconSolid as TerminalIconSolidClassic, TerminalIconThin as TerminalIconThinClassic } from "../static/classic/t.js";
import { TerminalIconDefault as TerminalIconDefaultDuotone, TerminalIconLight as TerminalIconLightDuotone, TerminalIconRegular as TerminalIconRegularDuotone, TerminalIconThin as TerminalIconThinDuotone } from "../static/duotone/t.js";
import { TerminalIconDuoRegular as TerminalIconDuoRegularJelly, TerminalIconFillRegular as TerminalIconFillRegularJelly, TerminalIconRegular as TerminalIconRegularJelly } from "../static/jelly/t.js";
import { TerminalIconLight as TerminalIconLightSharp, TerminalIconRegular as TerminalIconRegularSharp, TerminalIconSolid as TerminalIconSolidSharp, TerminalIconThin as TerminalIconThinSharp } from "../static/sharp/t.js";
import { TerminalIconLight as TerminalIconLightSharpDuotone, TerminalIconRegular as TerminalIconRegularSharpDuotone, TerminalIconSolid as TerminalIconSolidSharpDuotone, TerminalIconThin as TerminalIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TerminalIconLightClassic,
    "regular": TerminalIconRegularClassic,
    "solid": TerminalIconSolidClassic,
    "thin": TerminalIconThinClassic,
  },
  "duotone": {
    "default": TerminalIconDefaultDuotone,
    "light": TerminalIconLightDuotone,
    "regular": TerminalIconRegularDuotone,
    "thin": TerminalIconThinDuotone,
  },
  "jelly": {
    "duo-regular": TerminalIconDuoRegularJelly,
    "fill-regular": TerminalIconFillRegularJelly,
    "regular": TerminalIconRegularJelly,
  },
  "sharp": {
    "light": TerminalIconLightSharp,
    "regular": TerminalIconRegularSharp,
    "solid": TerminalIconSolidSharp,
    "thin": TerminalIconThinSharp,
  },
  "sharp-duotone": {
    "light": TerminalIconLightSharpDuotone,
    "regular": TerminalIconRegularSharpDuotone,
    "solid": TerminalIconSolidSharpDuotone,
    "thin": TerminalIconThinSharpDuotone,
  },
};

export const TerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
