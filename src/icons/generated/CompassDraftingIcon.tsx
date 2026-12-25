import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompassDraftingIconLight as CompassDraftingIconLightClassic, CompassDraftingIconRegular as CompassDraftingIconRegularClassic, CompassDraftingIconSolid as CompassDraftingIconSolidClassic, CompassDraftingIconThin as CompassDraftingIconThinClassic } from "../static/classic/c.js";
import { CompassDraftingIconDefault as CompassDraftingIconDefaultDuotone, CompassDraftingIconLight as CompassDraftingIconLightDuotone, CompassDraftingIconRegular as CompassDraftingIconRegularDuotone, CompassDraftingIconThin as CompassDraftingIconThinDuotone } from "../static/duotone/c.js";
import { CompassDraftingIconLight as CompassDraftingIconLightSharp, CompassDraftingIconRegular as CompassDraftingIconRegularSharp, CompassDraftingIconSolid as CompassDraftingIconSolidSharp, CompassDraftingIconThin as CompassDraftingIconThinSharp } from "../static/sharp/c.js";
import { CompassDraftingIconLight as CompassDraftingIconLightSharpDuotone, CompassDraftingIconRegular as CompassDraftingIconRegularSharpDuotone, CompassDraftingIconSolid as CompassDraftingIconSolidSharpDuotone, CompassDraftingIconThin as CompassDraftingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CompassDraftingIconLightClassic,
    "regular": CompassDraftingIconRegularClassic,
    "solid": CompassDraftingIconSolidClassic,
    "thin": CompassDraftingIconThinClassic,
  },
  "duotone": {
    "default": CompassDraftingIconDefaultDuotone,
    "light": CompassDraftingIconLightDuotone,
    "regular": CompassDraftingIconRegularDuotone,
    "thin": CompassDraftingIconThinDuotone,
  },
  "sharp": {
    "light": CompassDraftingIconLightSharp,
    "regular": CompassDraftingIconRegularSharp,
    "solid": CompassDraftingIconSolidSharp,
    "thin": CompassDraftingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompassDraftingIconLightSharpDuotone,
    "regular": CompassDraftingIconRegularSharpDuotone,
    "solid": CompassDraftingIconSolidSharpDuotone,
    "thin": CompassDraftingIconThinSharpDuotone,
  },
};

export const CompassDraftingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
