import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TreeDecoratedIconLight as TreeDecoratedIconLightClassic, TreeDecoratedIconRegular as TreeDecoratedIconRegularClassic, TreeDecoratedIconSolid as TreeDecoratedIconSolidClassic, TreeDecoratedIconThin as TreeDecoratedIconThinClassic } from "../static/classic/t.js";
import { TreeDecoratedIconDefault as TreeDecoratedIconDefaultDuotone, TreeDecoratedIconLight as TreeDecoratedIconLightDuotone, TreeDecoratedIconRegular as TreeDecoratedIconRegularDuotone, TreeDecoratedIconThin as TreeDecoratedIconThinDuotone } from "../static/duotone/t.js";
import { TreeDecoratedIconLight as TreeDecoratedIconLightSharp, TreeDecoratedIconRegular as TreeDecoratedIconRegularSharp, TreeDecoratedIconSolid as TreeDecoratedIconSolidSharp, TreeDecoratedIconThin as TreeDecoratedIconThinSharp } from "../static/sharp/t.js";
import { TreeDecoratedIconLight as TreeDecoratedIconLightSharpDuotone, TreeDecoratedIconRegular as TreeDecoratedIconRegularSharpDuotone, TreeDecoratedIconSolid as TreeDecoratedIconSolidSharpDuotone, TreeDecoratedIconThin as TreeDecoratedIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TreeDecoratedIconLightClassic,
    "regular": TreeDecoratedIconRegularClassic,
    "solid": TreeDecoratedIconSolidClassic,
    "thin": TreeDecoratedIconThinClassic,
  },
  "duotone": {
    "default": TreeDecoratedIconDefaultDuotone,
    "light": TreeDecoratedIconLightDuotone,
    "regular": TreeDecoratedIconRegularDuotone,
    "thin": TreeDecoratedIconThinDuotone,
  },
  "sharp": {
    "light": TreeDecoratedIconLightSharp,
    "regular": TreeDecoratedIconRegularSharp,
    "solid": TreeDecoratedIconSolidSharp,
    "thin": TreeDecoratedIconThinSharp,
  },
  "sharp-duotone": {
    "light": TreeDecoratedIconLightSharpDuotone,
    "regular": TreeDecoratedIconRegularSharpDuotone,
    "solid": TreeDecoratedIconSolidSharpDuotone,
    "thin": TreeDecoratedIconThinSharpDuotone,
  },
};

export const TreeDecoratedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
