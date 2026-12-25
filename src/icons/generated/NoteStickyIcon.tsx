import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NoteStickyIconLight as NoteStickyIconLightClassic, NoteStickyIconRegular as NoteStickyIconRegularClassic, NoteStickyIconSolid as NoteStickyIconSolidClassic, NoteStickyIconThin as NoteStickyIconThinClassic } from "../static/classic/n.js";
import { NoteStickyIconDefault as NoteStickyIconDefaultDuotone, NoteStickyIconLight as NoteStickyIconLightDuotone, NoteStickyIconRegular as NoteStickyIconRegularDuotone, NoteStickyIconThin as NoteStickyIconThinDuotone } from "../static/duotone/n.js";
import { NoteStickyIconLight as NoteStickyIconLightSharp, NoteStickyIconRegular as NoteStickyIconRegularSharp, NoteStickyIconSolid as NoteStickyIconSolidSharp, NoteStickyIconThin as NoteStickyIconThinSharp } from "../static/sharp/n.js";
import { NoteStickyIconLight as NoteStickyIconLightSharpDuotone, NoteStickyIconRegular as NoteStickyIconRegularSharpDuotone, NoteStickyIconSolid as NoteStickyIconSolidSharpDuotone, NoteStickyIconThin as NoteStickyIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NoteStickyIconLightClassic,
    "regular": NoteStickyIconRegularClassic,
    "solid": NoteStickyIconSolidClassic,
    "thin": NoteStickyIconThinClassic,
  },
  "duotone": {
    "default": NoteStickyIconDefaultDuotone,
    "light": NoteStickyIconLightDuotone,
    "regular": NoteStickyIconRegularDuotone,
    "thin": NoteStickyIconThinDuotone,
  },
  "sharp": {
    "light": NoteStickyIconLightSharp,
    "regular": NoteStickyIconRegularSharp,
    "solid": NoteStickyIconSolidSharp,
    "thin": NoteStickyIconThinSharp,
  },
  "sharp-duotone": {
    "light": NoteStickyIconLightSharpDuotone,
    "regular": NoteStickyIconRegularSharpDuotone,
    "solid": NoteStickyIconSolidSharpDuotone,
    "thin": NoteStickyIconThinSharpDuotone,
  },
};

export const NoteStickyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
