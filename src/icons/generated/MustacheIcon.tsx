import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MustacheIconLight as MustacheIconLightClassic, MustacheIconRegular as MustacheIconRegularClassic, MustacheIconSolid as MustacheIconSolidClassic, MustacheIconThin as MustacheIconThinClassic } from "../static/classic/m.js";
import { MustacheIconDefault as MustacheIconDefaultDuotone, MustacheIconLight as MustacheIconLightDuotone, MustacheIconRegular as MustacheIconRegularDuotone, MustacheIconThin as MustacheIconThinDuotone } from "../static/duotone/m.js";
import { MustacheIconLight as MustacheIconLightSharp, MustacheIconRegular as MustacheIconRegularSharp, MustacheIconSolid as MustacheIconSolidSharp, MustacheIconThin as MustacheIconThinSharp } from "../static/sharp/m.js";
import { MustacheIconLight as MustacheIconLightSharpDuotone, MustacheIconRegular as MustacheIconRegularSharpDuotone, MustacheIconSolid as MustacheIconSolidSharpDuotone, MustacheIconThin as MustacheIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MustacheIconLightClassic,
    "regular": MustacheIconRegularClassic,
    "solid": MustacheIconSolidClassic,
    "thin": MustacheIconThinClassic,
  },
  "duotone": {
    "default": MustacheIconDefaultDuotone,
    "light": MustacheIconLightDuotone,
    "regular": MustacheIconRegularDuotone,
    "thin": MustacheIconThinDuotone,
  },
  "sharp": {
    "light": MustacheIconLightSharp,
    "regular": MustacheIconRegularSharp,
    "solid": MustacheIconSolidSharp,
    "thin": MustacheIconThinSharp,
  },
  "sharp-duotone": {
    "light": MustacheIconLightSharpDuotone,
    "regular": MustacheIconRegularSharpDuotone,
    "solid": MustacheIconSolidSharpDuotone,
    "thin": MustacheIconThinSharpDuotone,
  },
};

export const MustacheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
