import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreesIconLight as TreesIconLightClassic, TreesIconRegular as TreesIconRegularClassic, TreesIconSolid as TreesIconSolidClassic, TreesIconThin as TreesIconThinClassic } from "../static/classic/t.js";
import { TreesIconDefault as TreesIconDefaultDuotone, TreesIconLight as TreesIconLightDuotone, TreesIconRegular as TreesIconRegularDuotone, TreesIconThin as TreesIconThinDuotone } from "../static/duotone/t.js";
import { TreesIconLight as TreesIconLightSharp, TreesIconRegular as TreesIconRegularSharp, TreesIconSolid as TreesIconSolidSharp, TreesIconThin as TreesIconThinSharp } from "../static/sharp/t.js";
import { TreesIconLight as TreesIconLightSharpDuotone, TreesIconRegular as TreesIconRegularSharpDuotone, TreesIconSolid as TreesIconSolidSharpDuotone, TreesIconThin as TreesIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreesIconLightClassic,
    "regular": TreesIconRegularClassic,
    "solid": TreesIconSolidClassic,
    "thin": TreesIconThinClassic,
  },
  "duotone": {
    "default": TreesIconDefaultDuotone,
    "light": TreesIconLightDuotone,
    "regular": TreesIconRegularDuotone,
    "thin": TreesIconThinDuotone,
  },
  "sharp": {
    "light": TreesIconLightSharp,
    "regular": TreesIconRegularSharp,
    "solid": TreesIconSolidSharp,
    "thin": TreesIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreesIconLightSharpDuotone,
    "regular": TreesIconRegularSharpDuotone,
    "solid": TreesIconSolidSharpDuotone,
    "thin": TreesIconThinSharpDuotone,
  },
};

export const TreesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
