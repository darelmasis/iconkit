import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreePalmIconLight as TreePalmIconLightClassic, TreePalmIconRegular as TreePalmIconRegularClassic, TreePalmIconSolid as TreePalmIconSolidClassic, TreePalmIconThin as TreePalmIconThinClassic } from "../static/classic/t.js";
import { TreePalmIconDefault as TreePalmIconDefaultDuotone, TreePalmIconLight as TreePalmIconLightDuotone, TreePalmIconRegular as TreePalmIconRegularDuotone, TreePalmIconThin as TreePalmIconThinDuotone } from "../static/duotone/t.js";
import { TreePalmIconLight as TreePalmIconLightSharp, TreePalmIconRegular as TreePalmIconRegularSharp, TreePalmIconSolid as TreePalmIconSolidSharp, TreePalmIconThin as TreePalmIconThinSharp } from "../static/sharp/t.js";
import { TreePalmIconLight as TreePalmIconLightSharpDuotone, TreePalmIconRegular as TreePalmIconRegularSharpDuotone, TreePalmIconSolid as TreePalmIconSolidSharpDuotone, TreePalmIconThin as TreePalmIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreePalmIconLightClassic,
    "regular": TreePalmIconRegularClassic,
    "solid": TreePalmIconSolidClassic,
    "thin": TreePalmIconThinClassic,
  },
  "duotone": {
    "default": TreePalmIconDefaultDuotone,
    "light": TreePalmIconLightDuotone,
    "regular": TreePalmIconRegularDuotone,
    "thin": TreePalmIconThinDuotone,
  },
  "sharp": {
    "light": TreePalmIconLightSharp,
    "regular": TreePalmIconRegularSharp,
    "solid": TreePalmIconSolidSharp,
    "thin": TreePalmIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreePalmIconLightSharpDuotone,
    "regular": TreePalmIconRegularSharpDuotone,
    "solid": TreePalmIconSolidSharpDuotone,
    "thin": TreePalmIconThinSharpDuotone,
  },
};

export const TreePalmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
