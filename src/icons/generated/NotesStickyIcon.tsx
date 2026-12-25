import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NotesStickyIconLight as NotesStickyIconLightClassic, NotesStickyIconRegular as NotesStickyIconRegularClassic, NotesStickyIconSolid as NotesStickyIconSolidClassic, NotesStickyIconThin as NotesStickyIconThinClassic } from "../static/classic/n.js";
import { NotesStickyIconDefault as NotesStickyIconDefaultDuotone, NotesStickyIconLight as NotesStickyIconLightDuotone, NotesStickyIconRegular as NotesStickyIconRegularDuotone, NotesStickyIconThin as NotesStickyIconThinDuotone } from "../static/duotone/n.js";
import { NotesStickyIconLight as NotesStickyIconLightSharp, NotesStickyIconRegular as NotesStickyIconRegularSharp, NotesStickyIconSolid as NotesStickyIconSolidSharp, NotesStickyIconThin as NotesStickyIconThinSharp } from "../static/sharp/n.js";
import { NotesStickyIconLight as NotesStickyIconLightSharpDuotone, NotesStickyIconRegular as NotesStickyIconRegularSharpDuotone, NotesStickyIconSolid as NotesStickyIconSolidSharpDuotone, NotesStickyIconThin as NotesStickyIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NotesStickyIconLightClassic,
    "regular": NotesStickyIconRegularClassic,
    "solid": NotesStickyIconSolidClassic,
    "thin": NotesStickyIconThinClassic,
  },
  "duotone": {
    "default": NotesStickyIconDefaultDuotone,
    "light": NotesStickyIconLightDuotone,
    "regular": NotesStickyIconRegularDuotone,
    "thin": NotesStickyIconThinDuotone,
  },
  "sharp": {
    "light": NotesStickyIconLightSharp,
    "regular": NotesStickyIconRegularSharp,
    "solid": NotesStickyIconSolidSharp,
    "thin": NotesStickyIconThinSharp,
  },
  "sharp-duotone": {
    "light": NotesStickyIconLightSharpDuotone,
    "regular": NotesStickyIconRegularSharpDuotone,
    "solid": NotesStickyIconSolidSharpDuotone,
    "thin": NotesStickyIconThinSharpDuotone,
  },
};

export const NotesStickyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
