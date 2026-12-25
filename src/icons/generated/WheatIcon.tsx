import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WheatIconLight as WheatIconLightClassic, WheatIconRegular as WheatIconRegularClassic, WheatIconSolid as WheatIconSolidClassic, WheatIconThin as WheatIconThinClassic } from "../static/classic/w.js";
import { WheatIconDefault as WheatIconDefaultDuotone, WheatIconLight as WheatIconLightDuotone, WheatIconRegular as WheatIconRegularDuotone, WheatIconThin as WheatIconThinDuotone } from "../static/duotone/w.js";
import { WheatIconLight as WheatIconLightSharp, WheatIconRegular as WheatIconRegularSharp, WheatIconSolid as WheatIconSolidSharp, WheatIconThin as WheatIconThinSharp } from "../static/sharp/w.js";
import { WheatIconLight as WheatIconLightSharpDuotone, WheatIconRegular as WheatIconRegularSharpDuotone, WheatIconSolid as WheatIconSolidSharpDuotone, WheatIconThin as WheatIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WheatIconLightClassic,
    "regular": WheatIconRegularClassic,
    "solid": WheatIconSolidClassic,
    "thin": WheatIconThinClassic,
  },
  "duotone": {
    "default": WheatIconDefaultDuotone,
    "light": WheatIconLightDuotone,
    "regular": WheatIconRegularDuotone,
    "thin": WheatIconThinDuotone,
  },
  "sharp": {
    "light": WheatIconLightSharp,
    "regular": WheatIconRegularSharp,
    "solid": WheatIconSolidSharp,
    "thin": WheatIconThinSharp,
  },
  "sharp-duotone": {
    "light": WheatIconLightSharpDuotone,
    "regular": WheatIconRegularSharpDuotone,
    "solid": WheatIconSolidSharpDuotone,
    "thin": WheatIconThinSharpDuotone,
  },
};

export const WheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
