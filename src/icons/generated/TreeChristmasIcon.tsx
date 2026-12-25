import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreeChristmasIconLight as TreeChristmasIconLightClassic, TreeChristmasIconRegular as TreeChristmasIconRegularClassic, TreeChristmasIconSolid as TreeChristmasIconSolidClassic, TreeChristmasIconThin as TreeChristmasIconThinClassic } from "../static/classic/t.js";
import { TreeChristmasIconDefault as TreeChristmasIconDefaultDuotone, TreeChristmasIconLight as TreeChristmasIconLightDuotone, TreeChristmasIconRegular as TreeChristmasIconRegularDuotone, TreeChristmasIconThin as TreeChristmasIconThinDuotone } from "../static/duotone/t.js";
import { TreeChristmasIconLight as TreeChristmasIconLightSharp, TreeChristmasIconRegular as TreeChristmasIconRegularSharp, TreeChristmasIconSolid as TreeChristmasIconSolidSharp, TreeChristmasIconThin as TreeChristmasIconThinSharp } from "../static/sharp/t.js";
import { TreeChristmasIconLight as TreeChristmasIconLightSharpDuotone, TreeChristmasIconRegular as TreeChristmasIconRegularSharpDuotone, TreeChristmasIconSolid as TreeChristmasIconSolidSharpDuotone, TreeChristmasIconThin as TreeChristmasIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreeChristmasIconLightClassic,
    "regular": TreeChristmasIconRegularClassic,
    "solid": TreeChristmasIconSolidClassic,
    "thin": TreeChristmasIconThinClassic,
  },
  "duotone": {
    "default": TreeChristmasIconDefaultDuotone,
    "light": TreeChristmasIconLightDuotone,
    "regular": TreeChristmasIconRegularDuotone,
    "thin": TreeChristmasIconThinDuotone,
  },
  "sharp": {
    "light": TreeChristmasIconLightSharp,
    "regular": TreeChristmasIconRegularSharp,
    "solid": TreeChristmasIconSolidSharp,
    "thin": TreeChristmasIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreeChristmasIconLightSharpDuotone,
    "regular": TreeChristmasIconRegularSharpDuotone,
    "solid": TreeChristmasIconSolidSharpDuotone,
    "thin": TreeChristmasIconThinSharpDuotone,
  },
};

export const TreeChristmasIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
