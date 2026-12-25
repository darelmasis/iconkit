import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreeLargeIconLight as TreeLargeIconLightClassic, TreeLargeIconRegular as TreeLargeIconRegularClassic, TreeLargeIconSolid as TreeLargeIconSolidClassic, TreeLargeIconThin as TreeLargeIconThinClassic } from "../static/classic/t.js";
import { TreeLargeIconDefault as TreeLargeIconDefaultDuotone, TreeLargeIconLight as TreeLargeIconLightDuotone, TreeLargeIconRegular as TreeLargeIconRegularDuotone, TreeLargeIconThin as TreeLargeIconThinDuotone } from "../static/duotone/t.js";
import { TreeLargeIconLight as TreeLargeIconLightSharp, TreeLargeIconRegular as TreeLargeIconRegularSharp, TreeLargeIconSolid as TreeLargeIconSolidSharp, TreeLargeIconThin as TreeLargeIconThinSharp } from "../static/sharp/t.js";
import { TreeLargeIconLight as TreeLargeIconLightSharpDuotone, TreeLargeIconRegular as TreeLargeIconRegularSharpDuotone, TreeLargeIconSolid as TreeLargeIconSolidSharpDuotone, TreeLargeIconThin as TreeLargeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreeLargeIconLightClassic,
    "regular": TreeLargeIconRegularClassic,
    "solid": TreeLargeIconSolidClassic,
    "thin": TreeLargeIconThinClassic,
  },
  "duotone": {
    "default": TreeLargeIconDefaultDuotone,
    "light": TreeLargeIconLightDuotone,
    "regular": TreeLargeIconRegularDuotone,
    "thin": TreeLargeIconThinDuotone,
  },
  "sharp": {
    "light": TreeLargeIconLightSharp,
    "regular": TreeLargeIconRegularSharp,
    "solid": TreeLargeIconSolidSharp,
    "thin": TreeLargeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreeLargeIconLightSharpDuotone,
    "regular": TreeLargeIconRegularSharpDuotone,
    "solid": TreeLargeIconSolidSharpDuotone,
    "thin": TreeLargeIconThinSharpDuotone,
  },
};

export const TreeLargeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
